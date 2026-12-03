import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const AclSchema = Type.Object(
  {
    acl_name: Type.String({ pattern: '^[^\\s]+$' }),
    criterion: Type.String({ pattern: '^[^\\s]+$' }),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    value: Type.Optional(Type.String()),
  },
  {
    ref: 'acl',
    additionalProperties: false,
    description:
      'The use of Access Control Lists (ACL) provides a flexible solution to perform\ncontent switching and generally to take decisions based on content extracted\nfrom the request, the response or any environmental status.\n',
  },
)

export type Acl = Static<typeof AclSchema>

export const AclFileSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    storage_name: Type.Optional(Type.String()),
  },
  { ref: 'acl_file', description: 'ACL File' },
)

export type AclFile = Static<typeof AclFileSchema>

export const AclFileEntrySchema = Type.Object(
  { id: Type.Optional(Type.String({ readOnly: true })), value: Type.Optional(Type.String()) },
  { ref: 'acl_file_entry', description: 'One ACL File Entry' },
)

export type AclFileEntry = Static<typeof AclFileEntrySchema>

export const AclFilesSchema = Type.Array(AclFileSchema, {
  ref: 'acl_files',
  description: 'Array of runtime acl files',
})

export type AclFiles = Static<typeof AclFilesSchema>

export const AclFilesEntriesSchema = Type.Array(AclFileEntrySchema, {
  ref: 'acl_files_entries',
  description: 'Array of entries of one runtime acl file',
})

export type AclFilesEntries = Static<typeof AclFilesEntriesSchema>

export const AclsSchema = Type.Array(AclSchema, {
  ref: 'acls',
  description: 'HAProxy ACL lines array (corresponds to acl directives)',
})

export type Acls = Static<typeof AclsSchema>

export const AcmeCertificateStatusSchema = Type.Object(
  {
    acme_section: Type.Optional(
      Type.String({ description: 'ACME section which generated the certificate.' }),
    ),
    certificate: Type.Optional(Type.String({ description: 'Certificate name' })),
    expiries_in: Type.Optional(Type.String({ description: 'Duration until certificate expiry.' })),
    expiry_date: Type.Optional(
      Type.String({ format: 'date-time', description: 'Certificate expiration date.' }),
    ),
    renewal_in: Type.Optional(
      Type.String({ description: 'Duration until the next planned renewal.' }),
    ),
    scheduled_renewal: Type.Optional(
      Type.String({ format: 'date-time', description: 'Planned date for certificate renewal.' }),
    ),
    state: Type.Optional(
      Type.String({ description: 'State of the ACME task, either "Running" or "Scheduled".' }),
    ),
  },
  {
    ref: 'acme_certificate_status',
    description: 'Status of a single ACME certificate from runtime.',
  },
)

export type AcmeCertificateStatus = Static<typeof AcmeCertificateStatusSchema>

export const AcmeProviderSchema = Type.Object(
  {
    account_key: Type.Optional(
      Type.String({ description: 'Path where the the ACME account key is stored' }),
    ),
    acme_provider: Type.Optional(
      Type.String({ description: 'DNS provider for the dns-01 challenge' }),
    ),
    acme_vars: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'List of variables passed to the dns-01 provider (typically API keys)',
      }),
    ),
    bits: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Number of bits used when generating an RSA certificate. Ignored when keytype is ECDSA (curves is used instead).',
        }),
        Type.Null(),
      ]),
    ),
    challenge: Type.Optional(
      Type.Union(
        [Type.Literal('http-01'), Type.Literal('dns-01'), Type.Literal('dns-persist-01')],
        { description: 'ACME challenge type.' },
      ),
    ),
    challenge_ready: Type.Optional(
      Type.Array(Type.Union([Type.Literal('cli'), Type.Literal('dns'), Type.Literal('none')]), {
        minItems: 1,
        maxItems: 2,
        uniqueItems: true,
        description:
          'How to wait for the DNS propagation: either wait for a CLI event on\nthe runtime socket (useful with dataplaneapi), or let HAProxy query\nthe DNS TXT record by itself using the default resolvers, or both,\nor none at all.\n',
      }),
    ),
    contact: Type.Optional(Type.String({ description: 'Contact email for the ACME account' })),
    curves: Type.Optional(Type.String({ description: 'Curves used with the ECDSA key type' })),
    directory: Type.String({
      pattern: '^https://[^\\s]+$',
      description:
        "URL to the ACME provider's directory. For example:\nhttps://acme-staging-v02.api.letsencrypt.org/directory\n",
    }),
    dns_delay: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Delay before the first DNS resolution attempt and between retries.',
        }),
        Type.Null(),
      ]),
    ),
    dns_timeout: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            "Timeout before DNS propagation check fails when using 'dns' in 'challenge_ready'.",
        }),
        Type.Null(),
      ]),
    ),
    eab_key_id: Type.Optional(Type.String({ description: 'Path where the EAB key id is stored' })),
    eab_mac_alg: Type.Optional(
      Type.Union([Type.Literal('HS256'), Type.Literal('HS384'), Type.Literal('HS512')], {
        description: 'MAC algorithm used for EAB signing',
      }),
    ),
    eab_mac_key: Type.Optional(
      Type.String({ description: 'Path where the EAB MAC key is stored' }),
    ),
    keytype: Type.Optional(
      Type.Union([Type.Literal('RSA'), Type.Literal('ECDSA')], {
        description: 'Type of key to generate',
      }),
    ),
    map: Type.Optional(
      Type.String({
        description: 'The map which will be used to store the ACME token (key) and thumbprint',
      }),
    ),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    name: Type.String({ description: "ACME provider's name" }),
    profile: Type.Optional(
      Type.String({
        description:
          "Request a specific certificate profile from the CA by including a 'profile'\nfield in the newOrder request (draft-ietf-acme-profiles). Profile names\nare CA-specific short identifiers (e.g. 'classic', 'shortlived').\n",
      }),
    ),
    reuse_key: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'Try to reuse the private key instead of generating a new one.',
      }),
    ),
  },
  {
    ref: 'acme_provider',
    additionalProperties: false,
    description: 'Define an ACME provider to generate certificates automatically',
  },
)

export type AcmeProvider = Static<typeof AcmeProviderSchema>

export const AcmeProvidersSchema = Type.Array(AcmeProviderSchema, {
  ref: 'acme_providers',
  description: 'List of ACME sections.',
})

export type AcmeProviders = Static<typeof AcmeProvidersSchema>

export const AcmeStatusSchema = Type.Array(AcmeCertificateStatusSchema, {
  ref: 'acme_status',
  description: 'Status of all the ACME certificates from runtime.',
})

export type AcmeStatus = Static<typeof AcmeStatusSchema>

export const AwsFiltersSchema = Type.Object(
  {
    key: Type.String({
      description:
        'Key to use as filter, using the format specified at https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-instances.html#options',
    }),
    value: Type.String({ description: 'Value of the filter to use' }),
  },
  { ref: 'awsFilters' },
)

export type AwsFilters = Static<typeof AwsFiltersSchema>

export const AwsRegionSchema = Type.Object(
  {
    access_key_id: Type.Optional(Type.String({ description: 'AWS Access Key ID.' })),
    allowlist: Type.Optional(
      Type.Array(AwsFiltersSchema, {
        description: 'Specify the AWS filters used to filter the EC2 instances to add',
      }),
    ),
    denylist: Type.Optional(
      Type.Array(AwsFiltersSchema, {
        description: 'Specify the AWS filters used to filter the EC2 instances to ignore',
      }),
    ),
    description: Type.Optional(Type.String()),
    enabled: Type.Boolean(),
    id: Type.Optional(
      Type.Union([
        Type.String({ pattern: '^[^\\s]+$', description: 'Auto generated ID.', readOnly: true }),
        Type.Null(),
      ]),
    ),
    ipv4_address: Type.Union([Type.Literal('private'), Type.Literal('public')], {
      description:
        'Select which IPv4 address the Service Discovery has to use for the backend server entry',
    }),
    name: Type.String(),
    region: Type.String(),
    retry_timeout: Type.Integer({
      minimum: 1,
      description: 'Duration in seconds in-between data pulling requests to the AWS region',
    }),
    secret_access_key: Type.Optional(Type.String({ description: 'AWS Secret Access Key.' })),
    server_slots_base: Type.Optional(Type.Integer({ default: 10 })),
    server_slots_growth_increment: Type.Optional(Type.Integer()),
    server_slots_growth_type: Type.Optional(
      Type.Union([Type.Literal('linear'), Type.Literal('exponential')], { default: 'exponential' }),
    ),
  },
  {
    ref: 'awsRegion',
    description: 'AWS region configuration',
    examples: [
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
  },
)

export type AwsRegion = Static<typeof AwsRegionSchema>

export const AwsRegionsSchema = Type.Array(AwsRegionSchema, {
  ref: 'awsRegions',
  description: 'AWS regions array',
})

export type AwsRegions = Static<typeof AwsRegionsSchema>

export const BalanceSchema = Type.Object(
  {
    algorithm: Type.Union([
      Type.Literal('first'),
      Type.Literal('hash'),
      Type.Literal('hdr'),
      Type.Literal('leastconn'),
      Type.Literal('random'),
      Type.Literal('rdp-cookie'),
      Type.Literal('roundrobin'),
      Type.Literal('source'),
      Type.Literal('static-rr'),
      Type.Literal('uri'),
      Type.Literal('url_param'),
    ]),
    hash_expression: Type.Optional(Type.String()),
    hdr_name: Type.Optional(Type.String()),
    hdr_use_domain_only: Type.Optional(Type.Boolean()),
    random_draws: Type.Optional(Type.Integer()),
    rdp_cookie_name: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    uri_depth: Type.Optional(Type.Integer()),
    uri_len: Type.Optional(Type.Integer()),
    uri_path_only: Type.Optional(Type.Boolean()),
    uri_whole: Type.Optional(Type.Boolean()),
    url_param: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    url_param_check_post: Type.Optional(Type.Integer()),
    url_param_max_wait: Type.Optional(Type.Integer()),
  },
  { ref: 'balance' },
)

export type Balance = Static<typeof BalanceSchema>

export const CompressionSchema = Type.Object(
  {
    'algo-req': Type.Optional(
      Type.Union([
        Type.Literal('identity'),
        Type.Literal('gzip'),
        Type.Literal('deflate'),
        Type.Literal('raw-deflate'),
      ]),
    ),
    algorithms: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('identity'),
          Type.Literal('gzip'),
          Type.Literal('deflate'),
          Type.Literal('raw-deflate'),
        ]),
      ),
    ),
    'algos-res': Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('identity'),
          Type.Literal('gzip'),
          Type.Literal('deflate'),
          Type.Literal('raw-deflate'),
        ]),
      ),
    ),
    direction: Type.Optional(
      Type.Union([Type.Literal('request'), Type.Literal('response'), Type.Literal('both')]),
    ),
    minsize_req: Type.Optional(Type.Integer()),
    minsize_res: Type.Optional(Type.Integer()),
    offload: Type.Optional(Type.Boolean()),
    types: Type.Optional(Type.Array(Type.String())),
    'types-req': Type.Optional(Type.Array(Type.String())),
    'types-res': Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'compression' },
)

export type Compression = Static<typeof CompressionSchema>

export const CookieSchema = Type.Object(
  {
    attr: Type.Optional(
      Type.Array(Type.Object({ value: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })) })),
    ),
    domain: Type.Optional(
      Type.Array(Type.Object({ value: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })) })),
    ),
    dynamic: Type.Optional(Type.Boolean()),
    httponly: Type.Optional(Type.Boolean()),
    indirect: Type.Optional(Type.Boolean()),
    maxidle: Type.Optional(Type.Integer()),
    maxlife: Type.Optional(Type.Integer()),
    name: Type.String({ pattern: '^[^\\s]+$' }),
    nocache: Type.Optional(Type.Boolean()),
    postonly: Type.Optional(Type.Boolean()),
    preserve: Type.Optional(Type.Boolean()),
    secure: Type.Optional(Type.Boolean()),
    type: Type.Optional(
      Type.Union([Type.Literal('rewrite'), Type.Literal('insert'), Type.Literal('prefix')]),
    ),
  },
  { ref: 'cookie' },
)

export type Cookie = Static<typeof CookieSchema>

export const ServerParamsSchema = Type.Object(
  {
    'agent-addr': Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    'agent-check': Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    'agent-inter': Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    'agent-port': Type.Optional(
      Type.Union([Type.Integer({ minimum: 1, maximum: 65535 }), Type.Null()]),
    ),
    'agent-send': Type.Optional(Type.String()),
    allow_0rtt: Type.Optional(Type.Boolean()),
    alpn: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    backup: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    cc: Type.Optional(Type.String()),
    check: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    'check-pool-conn-name': Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    'check-reuse-pool': Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    'check-send-proxy': Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    'check-sni': Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    'check-ssl': Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    check_alpn: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    check_proto: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    check_sni_auto: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    check_via_socks4: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    ciphers: Type.Optional(Type.String()),
    ciphersuites: Type.Optional(Type.String()),
    client_sigalgs: Type.Optional(Type.String()),
    cookie: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    crl_file: Type.Optional(Type.String()),
    curves: Type.Optional(Type.String()),
    downinter: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    error_limit: Type.Optional(Type.Integer()),
    fall: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    fastinter: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    force_sslv3: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description:
          'This field is deprecated in favor of sslv3, and will be removed in a future release',
      }),
    ),
    force_tlsv10: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description:
          'This field is deprecated in favor of tlsv10, and will be removed in a future release',
      }),
    ),
    force_tlsv11: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description:
          'This field is deprecated in favor of tlsv11, and will be removed in a future release',
      }),
    ),
    force_tlsv12: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description:
          'This field is deprecated in favor of tlsv12, and will be removed in a future release',
      }),
    ),
    force_tlsv13: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description:
          'This field is deprecated in favor of tlsv13, and will be removed in a future release',
      }),
    ),
    guid: Type.Optional(Type.String({ pattern: '^[A-Za-z0-9-_.:]+$' })),
    hash_key: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    health_check_address: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    health_check_port: Type.Optional(
      Type.Union([Type.Integer({ minimum: 1, maximum: 65535 }), Type.Null()]),
    ),
    http_hardening: Type.Optional(
      Type.String({
        pattern: '^[^\\s]+$',
        description:
          'Name of the http-hardening profile applied to traffic exchanged with this server,\nor "auto" to use no explicit profile.\n',
      }),
    ),
    idle_ping: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    'init-addr': Type.Optional(Type.Union([Type.String({ pattern: '^[^\\s]+$' }), Type.Null()])),
    'init-state': Type.Optional(
      Type.Union([
        Type.Literal('fully-up'),
        Type.Literal('up'),
        Type.Literal('down'),
        Type.Literal('fully-down'),
      ]),
    ),
    inter: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    ktls: Type.Optional(Type.Union([Type.Literal('on'), Type.Literal('off')])),
    'log-bufsize': Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    log_proto: Type.Optional(Type.Union([Type.Literal('legacy'), Type.Literal('octet-count')])),
    maintenance: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    max_reuse: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    maxconn: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    maxqueue: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    minconn: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    namespace: Type.Optional(Type.String()),
    no_sslv3: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description:
          'This field is deprecated in favor of sslv3, and will be removed in a future release',
      }),
    ),
    no_tlsv10: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description:
          'This field is deprecated in favor of tlsv10, and will be removed in a future release',
      }),
    ),
    no_tlsv11: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description:
          'This field is deprecated in favor of tlsv11, and will be removed in a future release',
      }),
    ),
    no_tlsv12: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description:
          'This field is deprecated in favor of tlsv12, and will be removed in a future release',
      }),
    ),
    no_tlsv13: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description:
          'This field is deprecated in favor of force_tlsv13, and will be removed in a future release',
      }),
    ),
    no_verifyhost: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    npn: Type.Optional(Type.String()),
    observe: Type.Optional(Type.Union([Type.Literal('layer4'), Type.Literal('layer7')])),
    'on-error': Type.Optional(
      Type.Union([
        Type.Literal('fastinter'),
        Type.Literal('fail-check'),
        Type.Literal('sudden-death'),
        Type.Literal('mark-down'),
      ]),
    ),
    'on-marked-down': Type.Optional(Type.Literal('shutdown-sessions')),
    'on-marked-up': Type.Optional(Type.Literal('shutdown-backup-sessions')),
    pha: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description:
          'TLS post-handshake authentication toward the backend. Omitted means unspecified;\nenabled emits "pha", disabled emits "no-pha".\n',
      }),
    ),
    pool_conn_name: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    pool_low_conn: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    pool_max_conn: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    pool_purge_delay: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    proto: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    'proxy-v2-options': Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('authority'),
          Type.Literal('cert-cn'),
          Type.Literal('cert-key'),
          Type.Literal('cert-sig'),
          Type.Literal('crc32c'),
          Type.Literal('ssl'),
          Type.Literal('ssl-cipher'),
          Type.Literal('unique-id'),
        ]),
      ),
    ),
    'quic-cc-algo': Type.Optional(
      Type.Union([
        Type.Literal('cubic'),
        Type.Literal('newreno'),
        Type.Literal('bbr'),
        Type.Literal('nocc'),
      ]),
    ),
    quic_cc_algo_max_window: Type.Optional(
      Type.Union([Type.Integer({ minimum: 10, maximum: 4194304 }), Type.Null()]),
    ),
    redir: Type.Optional(Type.String()),
    renegotiate: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'Toggles the secure renegotiation mechanism for an SSL backend.',
      }),
    ),
    'resolve-net': Type.Optional(
      Type.String({ pattern: '^([A-Za-z0-9.:/]+)(,[A-Za-z0-9.:/]+)*$' }),
    ),
    'resolve-prefer': Type.Optional(Type.Union([Type.Literal('ipv4'), Type.Literal('ipv6')])),
    resolve_opts: Type.Optional(
      Type.String({
        pattern:
          '^(allow-dup-ip|ignore-weight|prevent-dup-ip)(,(allow-dup-ip|ignore-weight|prevent-dup-ip))*$',
      }),
    ),
    resolvers: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    rise: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    'send-proxy': Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    'send-proxy-v2': Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    send_proxy_v2_ssl: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    send_proxy_v2_ssl_cn: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    'set-proxy-v2-tlv-fmt': Type.Optional(Type.Object({ id: Type.String(), value: Type.String() })),
    shard: Type.Optional(Type.Integer()),
    sigalgs: Type.Optional(Type.String()),
    slowstart: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    sni: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    sni_auto: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    socks4: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    source: Type.Optional(Type.String()),
    ssl: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    ssl_cafile: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    ssl_certificate: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    ssl_max_ver: Type.Optional(
      Type.Union([
        Type.Literal('SSLv3'),
        Type.Literal('TLSv1.0'),
        Type.Literal('TLSv1.1'),
        Type.Literal('TLSv1.2'),
        Type.Literal('TLSv1.3'),
      ]),
    ),
    ssl_min_ver: Type.Optional(
      Type.Union([
        Type.Literal('SSLv3'),
        Type.Literal('TLSv1.0'),
        Type.Literal('TLSv1.1'),
        Type.Literal('TLSv1.2'),
        Type.Literal('TLSv1.3'),
      ]),
    ),
    ssl_reuse: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    sslv3: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    stick: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    'strict-maxconn': Type.Optional(Type.Boolean()),
    tcp_md5sig: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    tcp_ut: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    tfo: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    tls_tickets: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    tlsv10: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    tlsv11: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    tlsv12: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    tlsv13: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    track: Type.Optional(Type.String()),
    verify: Type.Optional(Type.Union([Type.Literal('none'), Type.Literal('required')])),
    verifyhost: Type.Optional(Type.String()),
    weight: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ws: Type.Optional(Type.Union([Type.Literal('auto'), Type.Literal('h1'), Type.Literal('h2')])),
  },
  { ref: 'server_params' },
)

export type ServerParams = Static<typeof ServerParamsSchema>

export const DefaultServerSchema = ServerParamsSchema

export type DefaultServer = Static<typeof DefaultServerSchema>

export const EmailAlertSchema = Type.Object(
  {
    from: Type.String({ pattern: '^\\S+@\\S+$' }),
    level: Type.Optional(
      Type.Union([
        Type.Literal('emerg'),
        Type.Literal('alert'),
        Type.Literal('crit'),
        Type.Literal('err'),
        Type.Literal('warning'),
        Type.Literal('notice'),
        Type.Literal('info'),
        Type.Literal('debug'),
      ]),
    ),
    mailers: Type.String(),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    myhostname: Type.Optional(Type.String()),
    to: Type.String({ pattern: '^\\S+@\\S+$' }),
  },
  { ref: 'email_alert', description: 'Send emails for important log messages.' },
)

export type EmailAlert = Static<typeof EmailAlertSchema>

export const ErrorfileSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union([
        Type.Literal(200),
        Type.Literal(400),
        Type.Literal(401),
        Type.Literal(403),
        Type.Literal(404),
        Type.Literal(405),
        Type.Literal(407),
        Type.Literal(408),
        Type.Literal(410),
        Type.Literal(413),
        Type.Literal(425),
        Type.Literal(429),
        Type.Literal(500),
        Type.Literal(501),
        Type.Literal(502),
        Type.Literal(503),
        Type.Literal(504),
      ]),
    ),
    file: Type.Optional(Type.String()),
  },
  { ref: 'errorfile' },
)

export type Errorfile = Static<typeof ErrorfileSchema>

export const ErrorfilesSchema = Type.Object(
  {
    codes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal(200),
          Type.Literal(400),
          Type.Literal(401),
          Type.Literal(403),
          Type.Literal(404),
          Type.Literal(405),
          Type.Literal(407),
          Type.Literal(408),
          Type.Literal(410),
          Type.Literal(413),
          Type.Literal(425),
          Type.Literal(429),
          Type.Literal(500),
          Type.Literal(501),
          Type.Literal(502),
          Type.Literal(503),
          Type.Literal(504),
        ]),
      ),
    ),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    name: Type.Optional(Type.String()),
  },
  { ref: 'errorfiles' },
)

export type Errorfiles = Static<typeof ErrorfilesSchema>

export const ErrorlocSchema = Type.Object(
  {
    code: Type.Union([
      Type.Literal(200),
      Type.Literal(400),
      Type.Literal(401),
      Type.Literal(403),
      Type.Literal(404),
      Type.Literal(405),
      Type.Literal(407),
      Type.Literal(408),
      Type.Literal(410),
      Type.Literal(413),
      Type.Literal(425),
      Type.Literal(429),
      Type.Literal(500),
      Type.Literal(501),
      Type.Literal(502),
      Type.Literal(503),
      Type.Literal(504),
    ]),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    url: Type.String(),
  },
  { ref: 'errorloc' },
)

export type Errorloc = Static<typeof ErrorlocSchema>

export const ForwardedSchema = Type.Object(
  {
    by: Type.Optional(
      Type.Boolean({ description: 'Adds the by parameter using the local address.' }),
    ),
    by_expr: Type.Optional(
      Type.String({
        description: 'Adds the by parameter using the specified log-format expression.',
      }),
    ),
    by_port: Type.Optional(
      Type.Boolean({ description: 'Adds the by parameter port using the local port.' }),
    ),
    by_port_expr: Type.Optional(
      Type.String({
        description: 'Adds the by parameter port using the specified log-format expression.',
      }),
    ),
    enabled: Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
      description: 'Enables or disables insertion of the HTTP Forwarded header field.',
    }),
    for: Type.Optional(
      Type.Boolean({ description: 'Adds the for parameter using the client address.' }),
    ),
    for_expr: Type.Optional(
      Type.String({
        description: 'Adds the for parameter using the specified log-format expression.',
      }),
    ),
    for_port: Type.Optional(
      Type.Boolean({ description: 'Adds the for parameter port using the client port.' }),
    ),
    for_port_expr: Type.Optional(
      Type.String({
        description: 'Adds the for parameter port using the specified log-format expression.',
      }),
    ),
    host: Type.Optional(
      Type.Boolean({ description: 'Adds the host parameter using the request authority.' }),
    ),
    host_expr: Type.Optional(
      Type.String({
        description: 'Adds the host parameter using the specified log-format expression.',
      }),
    ),
    proto: Type.Optional(
      Type.Boolean({
        description: 'Adds the proto parameter using the incoming request protocol.',
      }),
    ),
  },
  { ref: 'forwarded', description: 'Controls insertion of the HTTP Forwarded header field.' },
)

export type Forwarded = Static<typeof ForwardedSchema>

export const ForwardforSchema = Type.Object(
  {
    enabled: Type.Literal('enabled'),
    except: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    header: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    ifnone: Type.Optional(Type.Boolean()),
  },
  { ref: 'forwardfor' },
)

export type Forwardfor = Static<typeof ForwardforSchema>

export const HashTypeSchema = Type.Object(
  {
    function: Type.Optional(
      Type.Union([
        Type.Literal('sdbm'),
        Type.Literal('djb2'),
        Type.Literal('wt6'),
        Type.Literal('crc32'),
        Type.Literal('none'),
      ]),
    ),
    method: Type.Optional(Type.Union([Type.Literal('map-based'), Type.Literal('consistent')])),
    modifier: Type.Optional(Type.Literal('avalanche')),
  },
  { ref: 'hash_type' },
)

export type HashType = Static<typeof HashTypeSchema>

export const HttpchkParamsSchema = Type.Object(
  {
    host: Type.Optional(Type.String()),
    method: Type.Optional(
      Type.Union([
        Type.Literal('HEAD'),
        Type.Literal('PUT'),
        Type.Literal('POST'),
        Type.Literal('GET'),
        Type.Literal('TRACE'),
        Type.Literal('PATCH'),
        Type.Literal('DELETE'),
        Type.Literal('CONNECT'),
        Type.Literal('OPTIONS'),
      ]),
    ),
    uri: Type.Optional(Type.String({ pattern: '^[^ ]*$' })),
    version: Type.Optional(Type.String()),
  },
  { ref: 'httpchk_params' },
)

export type HttpchkParams = Static<typeof HttpchkParamsSchema>

export const MysqlCheckParamsSchema = Type.Object(
  {
    client_version: Type.Optional(Type.Union([Type.Literal('pre-41'), Type.Literal('post-41')])),
    username: Type.Optional(Type.String()),
  },
  { ref: 'mysql_check_params' },
)

export type MysqlCheckParams = Static<typeof MysqlCheckParamsSchema>

export const OriginaltoSchema = Type.Object(
  {
    enabled: Type.Literal('enabled'),
    except: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    header: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
  },
  { ref: 'originalto' },
)

export type Originalto = Static<typeof OriginaltoSchema>

export const PersistRuleSchema = Type.Object(
  {
    rdp_cookie_name: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    type: Type.Literal('rdp-cookie'),
  },
  { ref: 'persist_rule' },
)

export type PersistRule = Static<typeof PersistRuleSchema>

export const PgsqlCheckParamsSchema = Type.Object(
  { username: Type.Optional(Type.String()) },
  { ref: 'pgsql_check_params' },
)

export type PgsqlCheckParams = Static<typeof PgsqlCheckParamsSchema>

export const RedispatchSchema = Type.Object(
  {
    enabled: Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    interval: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'redispatch' },
)

export type Redispatch = Static<typeof RedispatchSchema>

export const SmtpchkParamsSchema = Type.Object(
  { domain: Type.Optional(Type.String()), hello: Type.Optional(Type.String()) },
  { ref: 'smtpchk_params' },
)

export type SmtpchkParams = Static<typeof SmtpchkParamsSchema>

export const SourceSchema = Type.Object(
  {
    address: Type.String(),
    address_second: Type.Optional(Type.String()),
    hdr: Type.Optional(Type.String()),
    interface: Type.Optional(Type.String()),
    occ: Type.Optional(Type.String()),
    port: Type.Optional(Type.Integer({ minimum: 1, maximum: 65535 })),
    port_second: Type.Optional(Type.Integer({ minimum: 1, maximum: 65535 })),
    usesrc: Type.Optional(
      Type.Union([
        Type.Literal('address'),
        Type.Literal('client'),
        Type.Literal('clientip'),
        Type.Literal('hdr_ip'),
      ]),
    ),
  },
  { ref: 'source' },
)

export type Source = Static<typeof SourceSchema>

export const StatsAuthSchema = Type.Object(
  { passwd: Type.String(), user: Type.String() },
  { ref: 'stats_auth' },
)

export type StatsAuth = Static<typeof StatsAuthSchema>

export const StatsHttpRequestSchema = Type.Object(
  {
    cond: Type.Optional(Type.String()),
    cond_test: Type.Optional(Type.String()),
    realm: Type.Optional(Type.String()),
    type: Type.Union([Type.Literal('allow'), Type.Literal('deny'), Type.Literal('auth')]),
  },
  { ref: 'stats_http_request' },
)

export type StatsHttpRequest = Static<typeof StatsHttpRequestSchema>

export const StatsOptionsSchema = Type.Object(
  {
    stats_admin: Type.Optional(Type.Boolean()),
    stats_admin_cond: Type.Optional(Type.Union([Type.Literal('if'), Type.Literal('unless')])),
    stats_admin_cond_test: Type.Optional(Type.String()),
    stats_auths: Type.Optional(Type.Array(StatsAuthSchema)),
    stats_enable: Type.Optional(Type.Boolean()),
    stats_hide_version: Type.Optional(Type.Boolean()),
    stats_http_requests: Type.Optional(Type.Array(StatsHttpRequestSchema)),
    stats_maxconn: Type.Optional(Type.Integer({ minimum: 1 })),
    stats_realm: Type.Optional(Type.Boolean()),
    stats_realm_realm: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    stats_refresh_delay: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    stats_show_desc: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    stats_show_legends: Type.Optional(Type.Boolean()),
    stats_show_modules: Type.Optional(Type.Boolean()),
    stats_show_node_name: Type.Optional(
      Type.Union([Type.String({ pattern: '^[^\\s]+$' }), Type.Null()]),
    ),
    stats_show_version: Type.Optional(Type.Boolean()),
    stats_uri_prefix: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
  },
  { ref: 'stats_options' },
)

export type StatsOptions = Static<typeof StatsOptionsSchema>

export const ConfigStickTableSchema = Type.Object(
  {
    expire: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    keylen: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    nopurge: Type.Optional(Type.Boolean()),
    peers: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    recv_only: Type.Optional(Type.Boolean()),
    size: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    srvkey: Type.Optional(
      Type.Union([Type.Union([Type.Literal('addr'), Type.Literal('name')]), Type.Null()]),
    ),
    store: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    type: Type.Optional(
      Type.Union([
        Type.Literal('ip'),
        Type.Literal('ipv6'),
        Type.Literal('integer'),
        Type.Literal('string'),
        Type.Literal('binary'),
      ]),
    ),
    write_to: Type.Optional(Type.Union([Type.String({ pattern: '^[^\\s]+$' }), Type.Null()])),
  },
  { ref: 'config_stick_table' },
)

export type ConfigStickTable = Static<typeof ConfigStickTableSchema>

export const UseSmallBuffersSchema = Type.Object(
  {
    check: Type.Optional(Type.Boolean()),
    enabled: Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    l7_retries: Type.Optional(Type.Boolean()),
    queue: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'use_small_buffers',
    description: 'Enables support for small buffers for the given categories.',
  },
)

export type UseSmallBuffers = Static<typeof UseSmallBuffersSchema>

export const BackendBaseSchema = Type.Object(
  {
    abortonclose: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    accept_invalid_http_response: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    accept_unsafe_violations_in_http_response: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    adv_check: Type.Optional(
      Type.Union([
        Type.Literal('httpchk'),
        Type.Literal('ldap-check'),
        Type.Literal('mysql-check'),
        Type.Literal('pgsql-check'),
        Type.Literal('redis-check'),
        Type.Literal('smtpchk'),
        Type.Literal('ssl-hello-chk'),
        Type.Literal('tcp-check'),
      ]),
    ),
    allbackups: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    balance: Type.Optional(BalanceSchema),
    check_timeout: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    checkcache: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    compression: Type.Optional(CompressionSchema),
    connect_timeout: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    cookie: Type.Optional(CookieSchema),
    default_server: Type.Optional(DefaultServerSchema),
    description: Type.Optional(Type.String()),
    disabled: Type.Optional(Type.Boolean()),
    dynamic_cookie_key: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    email_alert: Type.Optional(EmailAlertSchema),
    enabled: Type.Optional(Type.Boolean()),
    error_files: Type.Optional(Type.Array(ErrorfileSchema)),
    errorfiles_from_http_errors: Type.Optional(Type.Array(ErrorfilesSchema)),
    errorloc302: Type.Optional(ErrorlocSchema),
    errorloc303: Type.Optional(ErrorlocSchema),
    external_check: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    external_check_command: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    external_check_path: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    force_persist: Type.Optional(
      Type.Object(
        {
          cond: Type.Union([Type.Literal('if'), Type.Literal('unless')]),
          cond_test: Type.String(),
        },
        {
          description:
            'This field is deprecated in favor of force_persist_list, and will be removed in a future release',
        },
      ),
    ),
    force_persist_list: Type.Optional(
      Type.Array(
        Type.Object({
          cond: Type.Union([Type.Literal('if'), Type.Literal('unless')]),
          cond_test: Type.String(),
        }),
      ),
    ),
    forwarded: Type.Optional(ForwardedSchema),
    forwardfor: Type.Optional(ForwardforSchema),
    from: Type.Optional(Type.String({ pattern: '^[A-Za-z0-9-_.:]+$' })),
    fullconn: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    guid: Type.Optional(Type.String({ pattern: '^[A-Za-z0-9-_.:]+$' })),
    h1_case_adjust_bogus_server: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    hash_balance_factor: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    hash_preserve_affinity: Type.Optional(
      Type.Union([Type.Literal('always'), Type.Literal('maxconn'), Type.Literal('maxqueue')]),
    ),
    hash_type: Type.Optional(HashTypeSchema),
    'http-buffer-request': Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    'http-drop-request-trailers': Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    'http-no-delay': Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    http_connection_mode: Type.Optional(
      Type.Union([
        Type.Literal('httpclose'),
        Type.Literal('http-server-close'),
        Type.Literal('http-keep-alive'),
      ]),
    ),
    http_keep_alive_timeout: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    http_pretend_keepalive: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    http_request_timeout: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    http_restrict_req_hdr_names: Type.Optional(
      Type.Union([Type.Literal('preserve'), Type.Literal('delete'), Type.Literal('reject')]),
    ),
    http_reuse: Type.Optional(
      Type.Union([
        Type.Literal('aggressive'),
        Type.Literal('always'),
        Type.Literal('never'),
        Type.Literal('safe'),
      ]),
    ),
    http_send_name_header: Type.Optional(
      Type.Union([
        Type.String({ description: 'The header string to use to send the server name' }),
        Type.Null(),
      ]),
    ),
    httpchk_params: Type.Optional(HttpchkParamsSchema),
    id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ignore_persist: Type.Optional(
      Type.Object(
        {
          cond: Type.Union([Type.Literal('if'), Type.Literal('unless')]),
          cond_test: Type.String(),
        },
        {
          description:
            'This field is deprecated in favor of ignore_persist_list, and will be removed in a future release',
        },
      ),
    ),
    ignore_persist_list: Type.Optional(
      Type.Array(
        Type.Object({
          cond: Type.Union([Type.Literal('if'), Type.Literal('unless')]),
          cond_test: Type.String(),
        }),
      ),
    ),
    independent_streams: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    load_server_state_from_file: Type.Optional(
      Type.Union([Type.Literal('global'), Type.Literal('local'), Type.Literal('none')]),
    ),
    log_health_checks: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    log_tag: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    max_keep_alive_queue: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    mode: Type.Optional(
      Type.Union([Type.Literal('http'), Type.Literal('tcp'), Type.Literal('log')]),
    ),
    mysql_check_params: Type.Optional(MysqlCheckParamsSchema),
    name: Type.String({ pattern: '^[A-Za-z0-9-_.:]+$' }),
    nolinger: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    originalto: Type.Optional(OriginaltoSchema),
    persist: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    persist_rule: Type.Optional(PersistRuleSchema),
    pgsql_check_params: Type.Optional(PgsqlCheckParamsSchema),
    prefer_last_server: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    queue_timeout: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    redispatch: Type.Optional(RedispatchSchema),
    retries: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    retry_on: Type.Optional(Type.String()),
    server_fin_timeout: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    server_state_file_name: Type.Optional(Type.String()),
    server_timeout: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    smtpchk_params: Type.Optional(SmtpchkParamsSchema),
    source: Type.Optional(SourceSchema),
    splice_auto: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    splice_request: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    splice_response: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    spop_check: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    srvtcpka: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    srvtcpka_cnt: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    srvtcpka_idle: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    srvtcpka_intvl: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    stats_options: Type.Optional(StatsOptionsSchema),
    stick_table: Type.Optional(ConfigStickTableSchema),
    tarpit_timeout: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    tcp_smart_connect: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    tcpka: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    transparent: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    tunnel_timeout: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    use_fcgi_app: Type.Optional(Type.String()),
    use_small_buffers: Type.Optional(UseSmallBuffersSchema),
  },
  {
    ref: 'backend_base',
    additionalProperties: false,
    description: 'HAProxy backend configuration',
    examples: [
      {
        adv_check: 'httpchk',
        balance: { algorithm: 'roundrobin' },
        forwardfor: { enabled: 'enabled' },
        httpchk_params: { method: 'GET', uri: '/check', version: 'HTTP/1.1' },
        mode: 'http',
        name: 'test_backend',
      },
    ],
  },
)

export type BackendBase = Static<typeof BackendBaseSchema>

export const FilterConfigSchema = Type.Object(
  {
    class: Type.Union([
      Type.Literal('trace'),
      Type.Literal('http-comp-req'),
      Type.Literal('http-comp-res'),
      Type.Literal('decomp-req'),
      Type.Literal('decomp-res'),
      Type.Literal('spoe'),
      Type.Literal('cache-store'),
      Type.Literal('fcgi'),
      Type.Literal('bwlim-in'),
      Type.Literal('bwlim-out'),
      Type.Literal('lua'),
    ]),
    default_limit: Type.Optional(
      Type.Integer({
        description:
          'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
      }),
    ),
    default_period: Type.Optional(
      Type.Integer({
        description:
          'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
      }),
    ),
    enabled: Type.Optional(Type.Boolean()),
    id: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z0-9._-]+$',
        description:
          'Filter instance identifier. Required by trace, spoe, cache-store, fcgi,\nbandwidth limitation and lua classes. It is the cache name for cache-store,\nthe FCGI application name for fcgi and the registered Lua filter name for lua.',
      }),
    ),
    key: Type.Optional(
      Type.String({
        description:
          'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
      }),
    ),
    lua_args: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Arguments passed to the filter registered as lua.<id>. Their meaning is\ndefined by the Lua script.',
      }),
    ),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    min_size: Type.Optional(
      Type.Integer({
        description:
          'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
      }),
    ),
    spoe_config: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    spoe_engine: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    table: Type.Optional(
      Type.String({
        description:
          'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
      }),
    ),
    trace_hexdump: Type.Optional(Type.Boolean()),
    trace_max_fwd: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    trace_quiet: Type.Optional(Type.Boolean()),
    trace_rnd_forwarding: Type.Optional(Type.Boolean()),
    trace_rnd_parsing: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'filter_config',
    additionalProperties: false,
    description: 'HAProxy filter instance configuration',
    examples: [{ class: 'trace', id: 'name', trace_rnd_parsing: true }],
  },
)

export type FilterConfig = Static<typeof FilterConfigSchema>

export const FilterConfigsSchema = Type.Array(FilterConfigSchema, {
  ref: 'filter_configs',
  description: 'HAProxy filter configurations array (corresponds to filter-config directive)',
})

export type FilterConfigs = Static<typeof FilterConfigsSchema>

export const FilterSchema = Type.Object(
  {
    app_name: Type.Optional(
      Type.String({
        pattern: '^[^\\s]+$',
        description: 'Name of the fcgi-app section this filter will use.',
      }),
    ),
    bandwidth_limit_name: Type.Optional(
      Type.String({
        pattern: '^[^\\s]+$',
        description:
          "Filter name that will be used by 'set-bandwidth-limit' actions to reference a specific bandwidth limitation filter",
      }),
    ),
    cache_name: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    default_limit: Type.Optional(
      Type.Integer({
        description:
          'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
      }),
    ),
    default_period: Type.Optional(
      Type.Integer({
        description:
          'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
      }),
    ),
    key: Type.Optional(
      Type.String({
        description:
          'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
      }),
    ),
    lua_args: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Optional arguments passed to the Lua filter constructor.',
      }),
    ),
    lua_name: Type.Optional(
      Type.String({
        pattern: '^[^\\s]+$',
        description:
          "Name of the Lua filter as registered by core.register_filter(), used in the 'filter lua.<name>' directive.",
      }),
    ),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    min_size: Type.Optional(
      Type.Integer({
        description:
          'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
      }),
    ),
    spoe_config: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    spoe_engine: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    table: Type.Optional(
      Type.String({
        description:
          'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
      }),
    ),
    trace_hexdump: Type.Optional(Type.Boolean()),
    trace_max_fwd: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    trace_name: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    trace_quiet: Type.Optional(Type.Boolean()),
    trace_rnd_forwarding: Type.Optional(Type.Boolean()),
    trace_rnd_parsing: Type.Optional(Type.Boolean()),
    type: Type.Union([
      Type.Literal('bwlim-in'),
      Type.Literal('bwlim-out'),
      Type.Literal('cache'),
      Type.Literal('compression'),
      Type.Literal('comp-req'),
      Type.Literal('comp-res'),
      Type.Literal('fcgi-app'),
      Type.Literal('spoe'),
      Type.Literal('trace'),
      Type.Literal('lua'),
    ]),
  },
  {
    ref: 'filter',
    additionalProperties: false,
    description: 'HAProxy filters',
    examples: [{ trace_name: 'name', trace_rnd_parsing: true, type: 'trace' }],
  },
)

export type Filter = Static<typeof FilterSchema>

export const FiltersSchema = Type.Array(FilterSchema, {
  ref: 'filters',
  description: 'HAProxy filters array (corresponds to filter directive)',
})

export type Filters = Static<typeof FiltersSchema>

export const FilterSelectorSchema = Type.Object(
  {
    class: Type.String({ pattern: '^[A-Za-z0-9._-]+$' }),
    id: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z0-9._-]+$',
        description:
          'Filter instance identifier. Required by trace, spoe, cache-store, fcgi,\nbandwidth limitation and lua classes.',
      }),
    ),
  },
  {
    ref: 'filter_selector',
    additionalProperties: false,
    description: 'Filter class or class/instance reference',
  },
)

export type FilterSelector = Static<typeof FilterSelectorSchema>

export const FilterRuleSchema = Type.Object(
  {
    filters: Type.Array(FilterSelectorSchema, { minItems: 1 }),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    type: Type.Union([Type.Literal('enable'), Type.Literal('disable')]),
  },
  {
    ref: 'filter_rule',
    additionalProperties: false,
    description: 'Ordered filter enable or disable operation',
    examples: [{ filters: [{ class: 'trace', id: 'A' }, { class: 'trace' }], type: 'enable' }],
  },
)

export type FilterRule = Static<typeof FilterRuleSchema>

export const FilterRulesSchema = Type.Array(FilterRuleSchema, {
  ref: 'filter_rules',
  description:
    'HAProxy filter enable/disable rules array (corresponds to filter-enable and filter-disable directives)',
})

export type FilterRules = Static<typeof FilterRulesSchema>

export const FilterSequenceRuleSchema = Type.Object(
  {
    direction: Type.Union([Type.Literal('before'), Type.Literal('after')]),
    instance: FilterSelectorSchema,
    target: FilterSelectorSchema,
  },
  { ref: 'filter_sequence_rule', additionalProperties: false },
)

export type FilterSequenceRule = Static<typeof FilterSequenceRuleSchema>

export const FilterSequenceSchema = Type.Object(
  {
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    rules: Type.Array(FilterSequenceRuleSchema, { minItems: 1 }),
    side: Type.Union([Type.Literal('global'), Type.Literal('request'), Type.Literal('response')]),
  },
  {
    ref: 'filter_sequence',
    additionalProperties: false,
    description: 'Ordered filter sequence rule line',
    examples: [
      { rules: [{ direction: 'before', instance: 'trace/A', target: 'trace/B' }], side: 'request' },
    ],
  },
)

export type FilterSequence = Static<typeof FilterSequenceSchema>

export const FilterSequencesSchema = Type.Array(FilterSequenceSchema, {
  ref: 'filter_sequences',
  description: 'HAProxy filter sequence lines array (corresponds to filter-sequence directive)',
})

export type FilterSequences = Static<typeof FilterSequencesSchema>

export const HttpAfterResponseRuleSchema = Type.Object(
  {
    acl_file: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    acl_keyfmt: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    capture_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    capture_len: Type.Optional(Type.Integer()),
    capture_sample: Type.Optional(
      Type.String({ pattern: '^(?:[A-Za-z]+\\("([A-Za-z\\s]+)"\\)|[A-Za-z]+)' }),
    ),
    cond: Type.Optional(Type.Union([Type.Literal('if'), Type.Literal('unless')])),
    cond_test: Type.Optional(Type.String()),
    hdr_expr: Type.Optional(Type.String()),
    hdr_format: Type.Optional(Type.String()),
    hdr_match: Type.Optional(Type.String()),
    hdr_method: Type.Optional(Type.String()),
    hdr_name: Type.Optional(Type.String()),
    hdr_prefix: Type.Optional(Type.String()),
    log_level: Type.Optional(
      Type.Union([
        Type.Literal('emerg'),
        Type.Literal('alert'),
        Type.Literal('crit'),
        Type.Literal('err'),
        Type.Literal('warning'),
        Type.Literal('notice'),
        Type.Literal('info'),
        Type.Literal('debug'),
        Type.Literal('silent'),
      ]),
    ),
    log_profile: Type.Optional(Type.String()),
    loggers: Type.Optional(
      Type.Array(Type.String({ pattern: '^[A-Za-z0-9-_.:]+$' }), {
        description: 'Names of the loggers sections to log to instead of the loggers of the proxy.',
      }),
    ),
    map_file: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    map_keyfmt: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    map_valuefmt: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    sc_expr: Type.Optional(Type.String()),
    sc_id: Type.Optional(Type.Integer()),
    sc_idx: Type.Optional(Type.Integer()),
    sc_int: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    status: Type.Optional(Type.Integer({ minimum: 100, maximum: 999 })),
    status_reason: Type.Optional(Type.String()),
    strict_mode: Type.Optional(Type.Union([Type.Literal('on'), Type.Literal('off')])),
    type: Type.Union([
      Type.Literal('add-header'),
      Type.Literal('add-headers-bin'),
      Type.Literal('allow'),
      Type.Literal('capture'),
      Type.Literal('del-acl'),
      Type.Literal('del-header'),
      Type.Literal('del-headers-bin'),
      Type.Literal('del-map'),
      Type.Literal('replace-header'),
      Type.Literal('replace-value'),
      Type.Literal('sc-add-gpc'),
      Type.Literal('sc-inc-gpc'),
      Type.Literal('sc-inc-gpc0'),
      Type.Literal('sc-inc-gpc1'),
      Type.Literal('sc-set-gpt'),
      Type.Literal('sc-set-gpt0'),
      Type.Literal('set-header'),
      Type.Literal('set-headers-bin'),
      Type.Literal('set-log-level'),
      Type.Literal('set-map'),
      Type.Literal('set-status'),
      Type.Literal('set-var'),
      Type.Literal('set-var-fmt'),
      Type.Literal('strict-mode'),
      Type.Literal('unset-var'),
      Type.Literal('do-log'),
    ]),
    var_expr: Type.Optional(Type.String()),
    var_format: Type.Optional(Type.String()),
    var_name: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    var_scope: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
  },
  {
    ref: 'http_after_response_rule',
    additionalProperties: false,
    description:
      'HAProxy HTTP after response rule configuration (corresponds to http-after-response directives)',
    examples: [
      {
        cond: 'unless',
        cond_test: '{ src 192.168.0.0/16 }',
        hdr_format: 'max-age=31536000',
        hdr_name: 'Strict-Transport-Security',
        type: 'set-header',
      },
    ],
  },
)

export type HttpAfterResponseRule = Static<typeof HttpAfterResponseRuleSchema>

export const HttpAfterResponseRulesSchema = Type.Array(HttpAfterResponseRuleSchema, {
  ref: 'http_after_response_rules',
  description:
    'HAProxy HTTP after response rules array (corresponds to http-after-response directives)',
})

export type HttpAfterResponseRules = Static<typeof HttpAfterResponseRulesSchema>

export const ReturnHeaderSchema = Type.Object(
  { fmt: Type.String(), name: Type.String() },
  { ref: 'return_header' },
)

export type ReturnHeader = Static<typeof ReturnHeaderSchema>

export const HttpCheckSchema = Type.Object(
  {
    addr: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    alpn: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    body: Type.Optional(Type.String()),
    body_log_format: Type.Optional(Type.String()),
    check_comment: Type.Optional(Type.String()),
    default: Type.Optional(Type.Boolean()),
    error_status: Type.Optional(
      Type.Union([
        Type.Literal('L7OKC'),
        Type.Literal('L7RSP'),
        Type.Literal('L7STS'),
        Type.Literal('L6RSP'),
        Type.Literal('L4CON'),
      ]),
    ),
    exclamation_mark: Type.Optional(Type.Boolean()),
    headers: Type.Optional(Type.Array(ReturnHeaderSchema)),
    linger: Type.Optional(Type.Boolean()),
    match: Type.Optional(
      Type.Union([
        Type.Literal('status'),
        Type.Literal('rstatus'),
        Type.Literal('hdr'),
        Type.Literal('fhdr'),
        Type.Literal('string'),
        Type.Literal('rstring'),
      ]),
    ),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    method: Type.Optional(
      Type.Union([
        Type.Literal('HEAD'),
        Type.Literal('PUT'),
        Type.Literal('POST'),
        Type.Literal('GET'),
        Type.Literal('TRACE'),
        Type.Literal('PATCH'),
        Type.Literal('DELETE'),
        Type.Literal('CONNECT'),
        Type.Literal('OPTIONS'),
      ]),
    ),
    min_recv: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ok_status: Type.Optional(
      Type.Union([
        Type.Literal('L7OK'),
        Type.Literal('L7OKC'),
        Type.Literal('L6OK'),
        Type.Literal('L4OK'),
      ]),
    ),
    on_error: Type.Optional(Type.String()),
    on_success: Type.Optional(Type.String()),
    pattern: Type.Optional(Type.String()),
    port: Type.Optional(Type.Union([Type.Integer({ minimum: 1, maximum: 65535 }), Type.Null()])),
    port_string: Type.Optional(Type.String()),
    proto: Type.Optional(Type.String()),
    send_proxy: Type.Optional(Type.Boolean()),
    sni: Type.Optional(Type.String()),
    ssl: Type.Optional(Type.Boolean()),
    'status-code': Type.Optional(Type.String()),
    tout_status: Type.Optional(
      Type.Union([Type.Literal('L7TOUT'), Type.Literal('L6TOUT'), Type.Literal('L4TOUT')]),
    ),
    type: Type.Union([
      Type.Literal('comment'),
      Type.Literal('connect'),
      Type.Literal('disable-on-404'),
      Type.Literal('expect'),
      Type.Literal('send'),
      Type.Literal('send-state'),
      Type.Literal('set-var'),
      Type.Literal('set-var-fmt'),
      Type.Literal('unset-var'),
    ]),
    uri: Type.Optional(Type.String()),
    uri_log_format: Type.Optional(Type.String()),
    var_expr: Type.Optional(Type.String()),
    var_format: Type.Optional(Type.String()),
    var_name: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    var_scope: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    version: Type.Optional(Type.String()),
    via_socks4: Type.Optional(Type.Boolean()),
  },
  { ref: 'http_check' },
)

export type HttpCheck = Static<typeof HttpCheckSchema>

export const HttpChecksSchema = Type.Array(HttpCheckSchema, { ref: 'http_checks' })

export type HttpChecks = Static<typeof HttpChecksSchema>

export const HttpErrorRuleSchema = Type.Object(
  {
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    return_content: Type.Optional(Type.String()),
    return_content_format: Type.Optional(
      Type.Union([
        Type.Literal('default-errorfiles'),
        Type.Literal('errorfile'),
        Type.Literal('errorfiles'),
        Type.Literal('file'),
        Type.Literal('lf-file'),
        Type.Literal('string'),
        Type.Literal('lf-string'),
      ]),
    ),
    return_content_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    return_hdrs: Type.Optional(Type.Array(ReturnHeaderSchema)),
    status: Type.Union([
      Type.Literal(200),
      Type.Literal(400),
      Type.Literal(401),
      Type.Literal(403),
      Type.Literal(404),
      Type.Literal(405),
      Type.Literal(407),
      Type.Literal(408),
      Type.Literal(410),
      Type.Literal(413),
      Type.Literal(425),
      Type.Literal(429),
      Type.Literal(500),
      Type.Literal(501),
      Type.Literal(502),
      Type.Literal(503),
      Type.Literal(504),
    ]),
    type: Type.Literal('status'),
  },
  {
    ref: 'http_error_rule',
    additionalProperties: false,
    description: 'HAProxy HTTP error rule configuration (corresponds to http-error directives)',
    examples: [{ index: 0, status: 425, type: 'status' }],
  },
)

export type HttpErrorRule = Static<typeof HttpErrorRuleSchema>

export const HttpErrorRulesSchema = Type.Array(HttpErrorRuleSchema, {
  ref: 'http_error_rules',
  description: 'HAProxy HTTP error rules array (corresponds to http-error directives)',
})

export type HttpErrorRules = Static<typeof HttpErrorRulesSchema>

export const HttpRequestRuleSchema = Type.Object(
  {
    acl_file: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    acl_keyfmt: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    auth_realm: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    bandwidth_limit_limit: Type.Optional(Type.String()),
    bandwidth_limit_name: Type.Optional(Type.String()),
    bandwidth_limit_period: Type.Optional(Type.String()),
    cache_name: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    capture_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    capture_len: Type.Optional(Type.Integer()),
    capture_sample: Type.Optional(
      Type.String({ pattern: '^(?:[A-Za-z]+\\("([A-Za-z\\s]+)"\\)|[A-Za-z]+)' }),
    ),
    cond: Type.Optional(Type.Union([Type.Literal('if'), Type.Literal('unless')])),
    cond_test: Type.Optional(Type.String()),
    deny_status: Type.Optional(
      Type.Union([Type.Integer({ minimum: 200, maximum: 599 }), Type.Null()]),
    ),
    expr: Type.Optional(Type.String()),
    hdr_expr: Type.Optional(Type.String()),
    hdr_format: Type.Optional(Type.String()),
    hdr_match: Type.Optional(Type.String()),
    hdr_method: Type.Optional(Type.String()),
    hdr_name: Type.Optional(Type.String()),
    hdr_prefix: Type.Optional(Type.String()),
    hint_format: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    hint_name: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    log_level: Type.Optional(
      Type.Union([
        Type.Literal('emerg'),
        Type.Literal('alert'),
        Type.Literal('crit'),
        Type.Literal('err'),
        Type.Literal('warning'),
        Type.Literal('notice'),
        Type.Literal('info'),
        Type.Literal('debug'),
        Type.Literal('silent'),
      ]),
    ),
    log_profile: Type.Optional(Type.String()),
    loggers: Type.Optional(
      Type.Array(Type.String({ pattern: '^[A-Za-z0-9-_.:]+$' }), {
        description: 'Names of the loggers sections to log to instead of the loggers of the proxy.',
      }),
    ),
    lua_action: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    lua_params: Type.Optional(Type.String()),
    map_file: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    map_keyfmt: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    map_valuefmt: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    mark_value: Type.Optional(Type.String({ pattern: '^(0x[0-9A-Fa-f]+|[0-9]+)$' })),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    method_fmt: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    nice_value: Type.Optional(Type.Integer({ minimum: -1024, maximum: 1024 })),
    no_early_hints: Type.Optional(Type.Boolean()),
    normalizer: Type.Optional(
      Type.Union([
        Type.Literal('fragment-encode'),
        Type.Literal('fragment-strip'),
        Type.Literal('path-merge-slashes'),
        Type.Literal('path-strip-dot'),
        Type.Literal('path-strip-dotdot'),
        Type.Literal('percent-decode-unreserved'),
        Type.Literal('percent-to-uppercase'),
        Type.Literal('query-sort-by-name'),
      ]),
    ),
    normalizer_full: Type.Optional(Type.Boolean()),
    normalizer_strict: Type.Optional(Type.Boolean()),
    path_fmt: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    path_match: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    protocol: Type.Optional(Type.Union([Type.Literal('ipv4'), Type.Literal('ipv6')])),
    'query-fmt': Type.Optional(Type.String()),
    redir_code: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Literal(301),
          Type.Literal(302),
          Type.Literal(303),
          Type.Literal(307),
          Type.Literal(308),
        ]),
        Type.Null(),
      ]),
    ),
    redir_option: Type.Optional(Type.String()),
    redir_type: Type.Optional(
      Type.Union([Type.Literal('location'), Type.Literal('prefix'), Type.Literal('scheme')]),
    ),
    redir_value: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    resolvers: Type.Optional(Type.String()),
    return_content: Type.Optional(Type.String()),
    return_content_format: Type.Optional(
      Type.Union([
        Type.Literal('default-errorfiles'),
        Type.Literal('errorfile'),
        Type.Literal('errorfiles'),
        Type.Literal('file'),
        Type.Literal('lf-file'),
        Type.Literal('string'),
        Type.Literal('lf-string'),
      ]),
    ),
    return_content_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    return_hdrs: Type.Optional(Type.Array(ReturnHeaderSchema)),
    return_status_code: Type.Optional(
      Type.Union([Type.Integer({ minimum: 200, maximum: 599 }), Type.Null()]),
    ),
    rst_ttl: Type.Optional(Type.Integer()),
    sc_expr: Type.Optional(Type.String()),
    sc_id: Type.Optional(Type.Integer()),
    sc_idx: Type.Optional(Type.Integer()),
    sc_int: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    service_name: Type.Optional(Type.String()),
    spoe_engine: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    spoe_group: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    strict_mode: Type.Optional(Type.Union([Type.Literal('on'), Type.Literal('off')])),
    timeout: Type.Optional(Type.String()),
    timeout_type: Type.Optional(
      Type.Union([
        Type.Literal('client'),
        Type.Literal('connect'),
        Type.Literal('queue'),
        Type.Literal('server'),
        Type.Literal('tarpit'),
        Type.Literal('tunnel'),
      ]),
    ),
    tos_value: Type.Optional(Type.String({ pattern: '^(0x[0-9A-Fa-f]+|[0-9]+)$' })),
    track_sc_key: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    track_sc_stick_counter: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    track_sc_table: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    type: Type.Union([
      Type.Literal('add-acl'),
      Type.Literal('add-header'),
      Type.Literal('add-headers-bin'),
      Type.Literal('allow'),
      Type.Literal('auth'),
      Type.Literal('cache-use'),
      Type.Literal('capture'),
      Type.Literal('del-acl'),
      Type.Literal('del-header'),
      Type.Literal('del-headers-bin'),
      Type.Literal('del-map'),
      Type.Literal('deny'),
      Type.Literal('disable-l7-retry'),
      Type.Literal('do-resolve'),
      Type.Literal('early-hint'),
      Type.Literal('lua'),
      Type.Literal('normalize-uri'),
      Type.Literal('pause'),
      Type.Literal('redirect'),
      Type.Literal('reject'),
      Type.Literal('replace-header'),
      Type.Literal('replace-path'),
      Type.Literal('replace-pathq'),
      Type.Literal('replace-uri'),
      Type.Literal('replace-value'),
      Type.Literal('return'),
      Type.Literal('sc-add-gpc'),
      Type.Literal('sc-inc-gpc'),
      Type.Literal('sc-inc-gpc0'),
      Type.Literal('sc-inc-gpc1'),
      Type.Literal('sc-set-gpt'),
      Type.Literal('sc-set-gpt0'),
      Type.Literal('send-spoe-group'),
      Type.Literal('set-bc-mark'),
      Type.Literal('set-bc-tos'),
      Type.Literal('set-dst'),
      Type.Literal('set-dst-port'),
      Type.Literal('set-fc-mark'),
      Type.Literal('set-fc-tos'),
      Type.Literal('set-header'),
      Type.Literal('set-headers-bin'),
      Type.Literal('set-log-level'),
      Type.Literal('set-map'),
      Type.Literal('set-mark'),
      Type.Literal('set-method'),
      Type.Literal('set-nice'),
      Type.Literal('set-path'),
      Type.Literal('set-pathq'),
      Type.Literal('set-priority-class'),
      Type.Literal('set-priority-offset'),
      Type.Literal('set-query'),
      Type.Literal('set-src'),
      Type.Literal('set-src-port'),
      Type.Literal('set-timeout'),
      Type.Literal('set-tos'),
      Type.Literal('set-uri'),
      Type.Literal('set-var'),
      Type.Literal('set-var-fmt'),
      Type.Literal('silent-drop'),
      Type.Literal('strict-mode'),
      Type.Literal('tarpit'),
      Type.Literal('track-sc'),
      Type.Literal('unset-var'),
      Type.Literal('use-service'),
      Type.Literal('wait-for-body'),
      Type.Literal('wait-for-handshake'),
      Type.Literal('set-bandwidth-limit'),
      Type.Literal('set-retries'),
      Type.Literal('do-log'),
    ]),
    'uri-fmt': Type.Optional(Type.String()),
    'uri-match': Type.Optional(Type.String()),
    var_expr: Type.Optional(Type.String()),
    var_format: Type.Optional(Type.String()),
    var_name: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    var_scope: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    wait_at_least: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    wait_time: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
  },
  {
    ref: 'http_request_rule',
    additionalProperties: false,
    description: 'HAProxy HTTP request rule configuration (corresponds to http-request directives)',
    examples: [
      {
        cond: 'unless',
        cond_test: '{ src 192.168.0.0/16 }',
        hdr_format: '%T',
        hdr_name: 'X-Haproxy-Current-Date',
        index: 0,
        type: 'add-header',
      },
    ],
  },
)

export type HttpRequestRule = Static<typeof HttpRequestRuleSchema>

export const HttpRequestRulesSchema = Type.Array(HttpRequestRuleSchema, {
  ref: 'http_request_rules',
  description: 'HAProxy HTTP request rules array (corresponds to http-request directives)',
})

export type HttpRequestRules = Static<typeof HttpRequestRulesSchema>

export const HttpResponseRuleSchema = Type.Object(
  {
    acl_file: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    acl_keyfmt: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    bandwidth_limit_limit: Type.Optional(Type.String()),
    bandwidth_limit_name: Type.Optional(Type.String()),
    bandwidth_limit_period: Type.Optional(Type.String()),
    cache_name: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    capture_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    capture_sample: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    cond: Type.Optional(Type.Union([Type.Literal('if'), Type.Literal('unless')])),
    cond_test: Type.Optional(Type.String()),
    deny_status: Type.Optional(
      Type.Union([Type.Integer({ minimum: 200, maximum: 599 }), Type.Null()]),
    ),
    expr: Type.Optional(Type.String()),
    hdr_expr: Type.Optional(Type.String()),
    hdr_format: Type.Optional(Type.String()),
    hdr_match: Type.Optional(Type.String()),
    hdr_method: Type.Optional(Type.String()),
    hdr_name: Type.Optional(Type.String()),
    hdr_prefix: Type.Optional(Type.String()),
    log_level: Type.Optional(
      Type.Union([
        Type.Literal('emerg'),
        Type.Literal('alert'),
        Type.Literal('crit'),
        Type.Literal('err'),
        Type.Literal('warning'),
        Type.Literal('notice'),
        Type.Literal('info'),
        Type.Literal('debug'),
        Type.Literal('silent'),
      ]),
    ),
    log_profile: Type.Optional(Type.String()),
    loggers: Type.Optional(
      Type.Array(Type.String({ pattern: '^[A-Za-z0-9-_.:]+$' }), {
        description: 'Names of the loggers sections to log to instead of the loggers of the proxy.',
      }),
    ),
    lua_action: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    lua_params: Type.Optional(Type.String()),
    map_file: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    map_keyfmt: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    map_valuefmt: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    mark_value: Type.Optional(Type.String({ pattern: '^(0x[0-9A-Fa-f]+|[0-9]+)$' })),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    nice_value: Type.Optional(Type.Integer({ minimum: -1024, maximum: 1024 })),
    redir_code: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Literal(301),
          Type.Literal(302),
          Type.Literal(303),
          Type.Literal(307),
          Type.Literal(308),
        ]),
        Type.Null(),
      ]),
    ),
    redir_option: Type.Optional(Type.String()),
    redir_type: Type.Optional(
      Type.Union([Type.Literal('location'), Type.Literal('prefix'), Type.Literal('scheme')]),
    ),
    redir_value: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    return_content: Type.Optional(Type.String()),
    return_content_format: Type.Optional(
      Type.Union([
        Type.Literal('default-errorfiles'),
        Type.Literal('errorfile'),
        Type.Literal('errorfiles'),
        Type.Literal('file'),
        Type.Literal('lf-file'),
        Type.Literal('string'),
        Type.Literal('lf-string'),
      ]),
    ),
    return_content_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    return_hdrs: Type.Optional(Type.Array(ReturnHeaderSchema)),
    return_status_code: Type.Optional(
      Type.Union([Type.Integer({ minimum: 200, maximum: 599 }), Type.Null()]),
    ),
    rst_ttl: Type.Optional(Type.Integer()),
    sc_expr: Type.Optional(Type.String()),
    sc_id: Type.Optional(Type.Integer()),
    sc_idx: Type.Optional(Type.Integer()),
    sc_int: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    spoe_engine: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    spoe_group: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    status: Type.Optional(Type.Integer({ minimum: 100, maximum: 999 })),
    status_reason: Type.Optional(Type.String()),
    strict_mode: Type.Optional(Type.Union([Type.Literal('on'), Type.Literal('off')])),
    timeout: Type.Optional(Type.String()),
    timeout_type: Type.Optional(
      Type.Union([
        Type.Literal('client'),
        Type.Literal('connect'),
        Type.Literal('queue'),
        Type.Literal('server'),
        Type.Literal('tarpit'),
        Type.Literal('tunnel'),
      ]),
    ),
    tos_value: Type.Optional(Type.String({ pattern: '^(0x[0-9A-Fa-f]+|[0-9]+)$' })),
    track_sc_key: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    track_sc_stick_counter: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    track_sc_table: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    type: Type.Union([
      Type.Literal('add-acl'),
      Type.Literal('add-header'),
      Type.Literal('add-headers-bin'),
      Type.Literal('allow'),
      Type.Literal('cache-store'),
      Type.Literal('capture'),
      Type.Literal('del-acl'),
      Type.Literal('del-header'),
      Type.Literal('del-headers-bin'),
      Type.Literal('del-map'),
      Type.Literal('deny'),
      Type.Literal('lua'),
      Type.Literal('pause'),
      Type.Literal('redirect'),
      Type.Literal('replace-header'),
      Type.Literal('replace-value'),
      Type.Literal('return'),
      Type.Literal('sc-add-gpc'),
      Type.Literal('sc-inc-gpc'),
      Type.Literal('sc-inc-gpc0'),
      Type.Literal('sc-inc-gpc1'),
      Type.Literal('sc-set-gpt'),
      Type.Literal('sc-set-gpt0'),
      Type.Literal('send-spoe-group'),
      Type.Literal('set-fc-mark'),
      Type.Literal('set-fc-tos'),
      Type.Literal('set-header'),
      Type.Literal('set-headers-bin'),
      Type.Literal('set-log-level'),
      Type.Literal('set-map'),
      Type.Literal('set-mark'),
      Type.Literal('set-nice'),
      Type.Literal('set-status'),
      Type.Literal('set-timeout'),
      Type.Literal('set-tos'),
      Type.Literal('set-var'),
      Type.Literal('set-var-fmt'),
      Type.Literal('silent-drop'),
      Type.Literal('strict-mode'),
      Type.Literal('track-sc'),
      Type.Literal('unset-var'),
      Type.Literal('wait-for-body'),
      Type.Literal('set-bandwidth-limit'),
      Type.Literal('do-log'),
    ]),
    var_expr: Type.Optional(Type.String()),
    var_format: Type.Optional(Type.String()),
    var_name: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    var_scope: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    wait_at_least: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    wait_time: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
  },
  {
    ref: 'http_response_rule',
    additionalProperties: false,
    description:
      'HAProxy HTTP response rule configuration (corresponds to http-response directives)',
    examples: [
      {
        cond: 'unless',
        cond_test: '{ src 192.168.0.0/16 }',
        hdr_format: '%T',
        hdr_name: 'X-Haproxy-Current-Date',
        index: 0,
        type: 'add-header',
      },
    ],
  },
)

export type HttpResponseRule = Static<typeof HttpResponseRuleSchema>

export const HttpResponseRulesSchema = Type.Array(HttpResponseRuleSchema, {
  ref: 'http_response_rules',
  description: 'HAProxy HTTP response rules array (corresponds to http-response directives)',
})

export type HttpResponseRules = Static<typeof HttpResponseRulesSchema>

export const LogTargetSchema = Type.Object(
  {
    address: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    facility: Type.Optional(
      Type.Union([
        Type.Literal('kern'),
        Type.Literal('user'),
        Type.Literal('mail'),
        Type.Literal('daemon'),
        Type.Literal('auth'),
        Type.Literal('syslog'),
        Type.Literal('lpr'),
        Type.Literal('news'),
        Type.Literal('uucp'),
        Type.Literal('cron'),
        Type.Literal('auth2'),
        Type.Literal('ftp'),
        Type.Literal('ntp'),
        Type.Literal('audit'),
        Type.Literal('alert'),
        Type.Literal('cron2'),
        Type.Literal('local0'),
        Type.Literal('local1'),
        Type.Literal('local2'),
        Type.Literal('local3'),
        Type.Literal('local4'),
        Type.Literal('local5'),
        Type.Literal('local6'),
        Type.Literal('local7'),
      ]),
    ),
    format: Type.Optional(
      Type.Union([
        Type.Literal('local'),
        Type.Literal('rfc3164'),
        Type.Literal('rfc5424'),
        Type.Literal('priority'),
        Type.Literal('short'),
        Type.Literal('timed'),
        Type.Literal('iso'),
        Type.Literal('raw'),
      ]),
    ),
    global: Type.Optional(Type.Boolean()),
    length: Type.Optional(Type.Integer()),
    level: Type.Optional(
      Type.Union([
        Type.Literal('emerg'),
        Type.Literal('alert'),
        Type.Literal('crit'),
        Type.Literal('err'),
        Type.Literal('warning'),
        Type.Literal('notice'),
        Type.Literal('info'),
        Type.Literal('debug'),
      ]),
    ),
    loggers: Type.Optional(
      Type.Array(Type.String({ pattern: '^[A-Za-z0-9-_.:]+$' }), {
        description:
          'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
      }),
    ),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    minlevel: Type.Optional(
      Type.Union([
        Type.Literal('emerg'),
        Type.Literal('alert'),
        Type.Literal('crit'),
        Type.Literal('err'),
        Type.Literal('warning'),
        Type.Literal('notice'),
        Type.Literal('info'),
        Type.Literal('debug'),
      ]),
    ),
    nolog: Type.Optional(Type.Boolean()),
    profile: Type.Optional(Type.String()),
    sample_range: Type.Optional(Type.String()),
    sample_size: Type.Optional(Type.Integer()),
  },
  {
    ref: 'log_target',
    additionalProperties: false,
    description: 'Per-instance logging of events and traffic.',
  },
)

export type LogTarget = Static<typeof LogTargetSchema>

export const LogTargetsSchema = Type.Array(LogTargetSchema, {
  ref: 'log_targets',
  description: 'HAProxy log target array (corresponds to log directives)',
})

export type LogTargets = Static<typeof LogTargetsSchema>

export const ServerSwitchingRuleSchema = Type.Object(
  {
    cond: Type.Optional(Type.Union([Type.Literal('if'), Type.Literal('unless')])),
    cond_test: Type.Optional(Type.String()),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    target_server: Type.String({ pattern: '^[^\\s]+$' }),
  },
  {
    ref: 'server_switching_rule',
    additionalProperties: false,
    description:
      'HAProxy server switching rule configuration (corresponds to use-server directive)',
    examples: [
      { cond: 'if', cond_test: '{ req.ssl_sni -i www.example.com }', target_server: 'www' },
    ],
  },
)

export type ServerSwitchingRule = Static<typeof ServerSwitchingRuleSchema>

export const ServerSwitchingRulesSchema = Type.Array(ServerSwitchingRuleSchema, {
  ref: 'server_switching_rules',
  description:
    'HAProxy backend server switching rules array (corresponds to use-server directives)',
})

export type ServerSwitchingRules = Static<typeof ServerSwitchingRulesSchema>

export const ServerTemplateSchema = Type.Intersect(
  [
    ServerParamsSchema,
    Type.Object({
      fqdn: Type.String(),
      id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
      metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
      num_or_range: Type.String(),
      port: Type.Optional(Type.Union([Type.Integer({ minimum: 1, maximum: 65535 }), Type.Null()])),
      prefix: Type.String({ pattern: '^[^\\s]+$' }),
    }),
  ],
  {
    ref: 'server_template',
    description: 'Set a template to initialize servers with shared parameters.',
    examples: [{ fqdn: 'google.com', num_or_range: '1-3', port: 80, prefix: 'srv' }],
  },
)

export type ServerTemplate = Static<typeof ServerTemplateSchema>

export const ServerSchema = Type.Intersect(
  [
    ServerParamsSchema,
    Type.Object({
      address: Type.String({ pattern: '^[^\\s]+$' }),
      id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
      metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
      name: Type.String({ pattern: '^[^\\s]+$' }),
      port: Type.Optional(Type.Union([Type.Integer({ minimum: 1, maximum: 65535 }), Type.Null()])),
    }),
  ],
  {
    ref: 'server',
    description: 'HAProxy backend server configuration',
    examples: [{ address: '10.1.1.1', name: 'www', port: 8080 }],
  },
)

export type Server = Static<typeof ServerSchema>

export const StickRuleSchema = Type.Object(
  {
    cond: Type.Optional(Type.Union([Type.Literal('if'), Type.Literal('unless')])),
    cond_test: Type.Optional(Type.String()),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    pattern: Type.String({ pattern: '^[^\\s]+$' }),
    table: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    type: Type.Union([
      Type.Literal('match'),
      Type.Literal('on'),
      Type.Literal('store-request'),
      Type.Literal('store-response'),
    ]),
  },
  {
    ref: 'stick_rule',
    additionalProperties: false,
    description:
      'Define a pattern used to create an entry in a stickiness table or matching condition or associate a user to a server.',
    examples: [{ pattern: 'src', type: 'match' }],
  },
)

export type StickRule = Static<typeof StickRuleSchema>

export const StickRulesSchema = Type.Array(StickRuleSchema, {
  ref: 'stick_rules',
  description:
    'HAProxy backend stick rules array (corresponds to stick store-request, stick match, stick on, stick store-response)',
})

export type StickRules = Static<typeof StickRulesSchema>

export const TcpCheckSchema = Type.Object(
  {
    action: Type.Union([
      Type.Literal('comment'),
      Type.Literal('connect'),
      Type.Literal('expect'),
      Type.Literal('send'),
      Type.Literal('send-lf'),
      Type.Literal('send-binary'),
      Type.Literal('send-binary-lf'),
      Type.Literal('set-var'),
      Type.Literal('set-var-fmt'),
      Type.Literal('unset-var'),
    ]),
    addr: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    alpn: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    check_comment: Type.Optional(Type.String()),
    data: Type.Optional(Type.String()),
    default: Type.Optional(Type.Boolean()),
    error_status: Type.Optional(
      Type.Union([
        Type.Literal('L7OKC'),
        Type.Literal('L7RSP'),
        Type.Literal('L7STS'),
        Type.Literal('L6RSP'),
        Type.Literal('L4CON'),
      ]),
    ),
    exclamation_mark: Type.Optional(Type.Boolean()),
    fmt: Type.Optional(Type.String()),
    hex_fmt: Type.Optional(Type.String()),
    hex_string: Type.Optional(Type.String()),
    linger: Type.Optional(Type.Boolean()),
    match: Type.Optional(
      Type.Union([
        Type.Literal('string'),
        Type.Literal('rstring'),
        Type.Literal('string-lf'),
        Type.Literal('binary'),
        Type.Literal('rbinary'),
        Type.Literal('binary-lf'),
      ]),
    ),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    min_recv: Type.Optional(Type.Integer()),
    ok_status: Type.Optional(
      Type.Union([
        Type.Literal('L7OK'),
        Type.Literal('L7OKC'),
        Type.Literal('L6OK'),
        Type.Literal('L4OK'),
      ]),
    ),
    on_error: Type.Optional(Type.String()),
    on_success: Type.Optional(Type.String()),
    pattern: Type.Optional(Type.String()),
    port: Type.Optional(Type.Union([Type.Integer({ minimum: 1, maximum: 65535 }), Type.Null()])),
    port_string: Type.Optional(Type.String()),
    proto: Type.Optional(Type.String()),
    send_proxy: Type.Optional(Type.Boolean()),
    sni: Type.Optional(Type.String()),
    ssl: Type.Optional(Type.Boolean()),
    'status-code': Type.Optional(Type.String()),
    tout_status: Type.Optional(
      Type.Union([Type.Literal('L7TOUT'), Type.Literal('L6TOUT'), Type.Literal('L4TOUT')]),
    ),
    var_expr: Type.Optional(Type.String()),
    var_fmt: Type.Optional(Type.String()),
    var_name: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    var_scope: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    via_socks4: Type.Optional(Type.Boolean()),
  },
  { ref: 'tcp_check' },
)

export type TcpCheck = Static<typeof TcpCheckSchema>

export const TcpChecksSchema = Type.Array(TcpCheckSchema, { ref: 'tcp_checks' })

export type TcpChecks = Static<typeof TcpChecksSchema>

export const TcpRequestRuleSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Union([
        Type.Literal('accept'),
        Type.Literal('attach-srv'),
        Type.Literal('capture'),
        Type.Literal('do-resolve'),
        Type.Literal('expect-netscaler-cip'),
        Type.Literal('expect-proxy'),
        Type.Literal('lua'),
        Type.Literal('reject'),
        Type.Literal('sc-add-gpc'),
        Type.Literal('sc-inc-gpc'),
        Type.Literal('sc-inc-gpc0'),
        Type.Literal('sc-inc-gpc1'),
        Type.Literal('sc-set-gpt'),
        Type.Literal('sc-set-gpt0'),
        Type.Literal('send-spoe-group'),
        Type.Literal('set-bandwidth-limit'),
        Type.Literal('set-bc-mark'),
        Type.Literal('set-bc-tos'),
        Type.Literal('set-dst-port'),
        Type.Literal('set-dst'),
        Type.Literal('set-fc-mark'),
        Type.Literal('set-fc-tos'),
        Type.Literal('set-log-level'),
        Type.Literal('set-mark'),
        Type.Literal('set-nice'),
        Type.Literal('set-priority-class'),
        Type.Literal('set-priority-offset'),
        Type.Literal('set-src'),
        Type.Literal('set-src-port'),
        Type.Literal('set-tos'),
        Type.Literal('set-var'),
        Type.Literal('set-var-fmt'),
        Type.Literal('silent-drop'),
        Type.Literal('switch-mode'),
        Type.Literal('track-sc'),
        Type.Literal('unset-var'),
        Type.Literal('use-service'),
        Type.Literal('set-retries'),
        Type.Literal('do-log'),
      ]),
    ),
    bandwidth_limit_limit: Type.Optional(Type.String()),
    bandwidth_limit_name: Type.Optional(Type.String()),
    bandwidth_limit_period: Type.Optional(Type.String()),
    capture_len: Type.Optional(Type.Integer()),
    capture_sample: Type.Optional(
      Type.String({ pattern: '^(?:[A-Za-z]+\\("([A-Za-z\\s]+)"\\)|[A-Za-z]+)' }),
    ),
    cond: Type.Optional(Type.Union([Type.Literal('if'), Type.Literal('unless')])),
    cond_test: Type.Optional(Type.String()),
    expr: Type.Optional(Type.String()),
    gpt_value: Type.Optional(Type.String()),
    log_level: Type.Optional(
      Type.Union([
        Type.Literal('emerg'),
        Type.Literal('alert'),
        Type.Literal('crit'),
        Type.Literal('err'),
        Type.Literal('warning'),
        Type.Literal('notice'),
        Type.Literal('info'),
        Type.Literal('debug'),
        Type.Literal('silent'),
      ]),
    ),
    log_profile: Type.Optional(Type.String()),
    loggers: Type.Optional(
      Type.Array(Type.String({ pattern: '^[A-Za-z0-9-_.:]+$' }), {
        description: 'Names of the loggers sections to log to instead of the loggers of the proxy.',
      }),
    ),
    lua_action: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    lua_params: Type.Optional(Type.String()),
    mark_value: Type.Optional(Type.String({ pattern: '^(0x[0-9A-Fa-f]+|[0-9]+)$' })),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    nice_value: Type.Optional(Type.Integer({ minimum: -1024, maximum: 1024 })),
    resolve_protocol: Type.Optional(Type.Union([Type.Literal('ipv4'), Type.Literal('ipv6')])),
    resolve_resolvers: Type.Optional(Type.String()),
    resolve_var: Type.Optional(Type.String()),
    rst_ttl: Type.Optional(Type.Integer()),
    sc_idx: Type.Optional(Type.String()),
    sc_inc_id: Type.Optional(Type.String()),
    sc_int: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    server_name: Type.Optional(Type.String()),
    service_name: Type.Optional(Type.String()),
    spoe_engine_name: Type.Optional(Type.String()),
    spoe_group_name: Type.Optional(Type.String()),
    switch_mode_proto: Type.Optional(Type.String()),
    timeout: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    tos_value: Type.Optional(Type.String({ pattern: '^(0x[0-9A-Fa-f]+|[0-9]+)$' })),
    track_key: Type.Optional(Type.String()),
    track_stick_counter: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    track_table: Type.Optional(Type.String()),
    type: Type.Union([
      Type.Literal('connection'),
      Type.Literal('content'),
      Type.Literal('inspect-delay'),
      Type.Literal('session'),
    ]),
    var_format: Type.Optional(Type.String()),
    var_name: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    var_scope: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
  },
  {
    ref: 'tcp_request_rule',
    additionalProperties: false,
    description: 'HAProxy TCP Request Rule configuration (corresponds to tcp-request)',
    examples: [{ cond: 'if', cond_test: '{ src 192.168.0.0/16 }', index: 0, type: 'connection' }],
  },
)

export type TcpRequestRule = Static<typeof TcpRequestRuleSchema>

export const TcpRequestRulesSchema = Type.Array(TcpRequestRuleSchema, {
  ref: 'tcp_request_rules',
  description: 'HAProxy TCP request rules array (corresponds to tcp-request directive)',
})

export type TcpRequestRules = Static<typeof TcpRequestRulesSchema>

export const TcpResponseRuleSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Union([
        Type.Literal('accept'),
        Type.Literal('close'),
        Type.Literal('lua'),
        Type.Literal('reject'),
        Type.Literal('sc-add-gpc'),
        Type.Literal('sc-inc-gpc'),
        Type.Literal('sc-inc-gpc0'),
        Type.Literal('sc-inc-gpc1'),
        Type.Literal('sc-set-gpt'),
        Type.Literal('sc-set-gpt0'),
        Type.Literal('send-spoe-group'),
        Type.Literal('set-bandwidth-limit'),
        Type.Literal('set-fc-mark'),
        Type.Literal('set-fc-tos'),
        Type.Literal('set-log-level'),
        Type.Literal('set-mark'),
        Type.Literal('set-nice'),
        Type.Literal('set-tos'),
        Type.Literal('set-var'),
        Type.Literal('set-var-fmt'),
        Type.Literal('silent-drop'),
        Type.Literal('unset-var'),
        Type.Literal('do-log'),
      ]),
    ),
    bandwidth_limit_limit: Type.Optional(Type.String()),
    bandwidth_limit_name: Type.Optional(Type.String()),
    bandwidth_limit_period: Type.Optional(Type.String()),
    cond: Type.Optional(Type.Union([Type.Literal('if'), Type.Literal('unless')])),
    cond_test: Type.Optional(Type.String()),
    expr: Type.Optional(Type.String()),
    log_level: Type.Optional(
      Type.Union([
        Type.Literal('emerg'),
        Type.Literal('alert'),
        Type.Literal('crit'),
        Type.Literal('err'),
        Type.Literal('warning'),
        Type.Literal('notice'),
        Type.Literal('info'),
        Type.Literal('debug'),
        Type.Literal('silent'),
      ]),
    ),
    log_profile: Type.Optional(Type.String()),
    loggers: Type.Optional(
      Type.Array(Type.String({ pattern: '^[A-Za-z0-9-_.:]+$' }), {
        description: 'Names of the loggers sections to log to instead of the loggers of the proxy.',
      }),
    ),
    lua_action: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    lua_params: Type.Optional(Type.String()),
    mark_value: Type.Optional(Type.String({ pattern: '^(0x[0-9A-Fa-f]+|[0-9]+)$' })),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    nice_value: Type.Optional(Type.Integer({ minimum: -1024, maximum: 1024 })),
    rst_ttl: Type.Optional(Type.Integer()),
    sc_expr: Type.Optional(Type.String()),
    sc_id: Type.Optional(Type.Integer()),
    sc_idx: Type.Optional(Type.Integer()),
    sc_int: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    spoe_engine: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    spoe_group: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    timeout: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    tos_value: Type.Optional(Type.String({ pattern: '^(0x[0-9A-Fa-f]+|[0-9]+)$' })),
    type: Type.Union([Type.Literal('content'), Type.Literal('inspect-delay')]),
    var_format: Type.Optional(Type.String()),
    var_name: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    var_scope: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
  },
  {
    ref: 'tcp_response_rule',
    additionalProperties: false,
    description: 'HAProxy TCP Response Rule configuration (corresponds to tcp-response)',
    examples: [{ cond: 'if', cond_test: '{ src 192.168.0.0/16 }', index: 0, type: 'content' }],
  },
)

export type TcpResponseRule = Static<typeof TcpResponseRuleSchema>

export const TcpResponseRulesSchema = Type.Array(TcpResponseRuleSchema, {
  ref: 'tcp_response_rules',
  description: 'HAProxy TCP response rules array (corresponds to tcp-response directive)',
})

export type TcpResponseRules = Static<typeof TcpResponseRulesSchema>

export const BackendSchema = Type.Intersect(
  [
    BackendBaseSchema,
    Type.Object({
      acl_list: Type.Optional(AclsSchema),
      filter_config_list: Type.Optional(FilterConfigsSchema),
      filter_list: Type.Optional(FiltersSchema),
      filter_rule_list: Type.Optional(FilterRulesSchema),
      filter_sequence_list: Type.Optional(FilterSequencesSchema),
      http_after_response_rule_list: Type.Optional(HttpAfterResponseRulesSchema),
      http_check_list: Type.Optional(HttpChecksSchema),
      http_error_rule_list: Type.Optional(HttpErrorRulesSchema),
      http_request_rule_list: Type.Optional(HttpRequestRulesSchema),
      http_response_rule_list: Type.Optional(HttpResponseRulesSchema),
      log_target_list: Type.Optional(LogTargetsSchema),
      server_switching_rule_list: Type.Optional(ServerSwitchingRulesSchema),
      server_templates: Type.Optional(Type.Record(Type.String(), ServerTemplateSchema)),
      servers: Type.Optional(Type.Record(Type.String(), ServerSchema)),
      stick_rule_list: Type.Optional(StickRulesSchema),
      tcp_check_rule_list: Type.Optional(TcpChecksSchema),
      tcp_request_rule_list: Type.Optional(TcpRequestRulesSchema),
      tcp_response_rule_list: Type.Optional(TcpResponseRulesSchema),
    }),
  ],
  { ref: 'backend', description: 'Backend with all its children resources' },
)

export type Backend = Static<typeof BackendSchema>

export const BackendSwitchingRuleSchema = Type.Object(
  {
    cond: Type.Optional(Type.Union([Type.Literal('if'), Type.Literal('unless')])),
    cond_test: Type.Optional(Type.String()),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    name: Type.String({ pattern: '^[^\\s]+$' }),
  },
  {
    ref: 'backend_switching_rule',
    additionalProperties: false,
    description:
      'HAProxy backend switching rule configuration (corresponds to use_backend directive)',
    examples: [
      {
        cond: 'if',
        cond_test: '{ req.ssl_sni -i www.example.com }',
        index: 0,
        name: 'test_backend',
      },
    ],
  },
)

export type BackendSwitchingRule = Static<typeof BackendSwitchingRuleSchema>

export const BackendSwitchingRulesSchema = Type.Array(BackendSwitchingRuleSchema, {
  ref: 'backend_switching_rules',
  description: 'HAProxy backend switching rules array (corresponds to use_backend directives)',
})

export type BackendSwitchingRules = Static<typeof BackendSwitchingRulesSchema>

export const BackendsSchema = Type.Array(BackendSchema, {
  ref: 'backends',
  description: 'HAProxy backends array',
})

export type Backends = Static<typeof BackendsSchema>

export const BindParamsSchema = Type.Object(
  {
    accept_netscaler_cip: Type.Optional(Type.Integer()),
    accept_proxy: Type.Optional(Type.Boolean()),
    allow_0rtt: Type.Optional(Type.Boolean()),
    alpn: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    backlog: Type.Optional(Type.String()),
    ca_ignore_err: Type.Optional(Type.String()),
    ca_sign_file: Type.Optional(Type.String()),
    ca_sign_pass: Type.Optional(Type.String()),
    ca_verify_file: Type.Optional(Type.String()),
    cc: Type.Optional(Type.String()),
    ciphers: Type.Optional(Type.String()),
    ciphersuites: Type.Optional(Type.String()),
    client_sigalgs: Type.Optional(Type.String()),
    crl_file: Type.Optional(Type.String()),
    crt_ignore_err: Type.Optional(Type.String()),
    crt_list: Type.Optional(
      Type.String({
        description:
          "All of the certificate list files delimited by ':' as mentioned as a crt-list on the bind line.",
      }),
    ),
    curves: Type.Optional(Type.String()),
    default_crt_list: Type.Optional(Type.Array(Type.String({ pattern: '^[^\\s]+$' }))),
    defer_accept: Type.Optional(Type.Boolean()),
    ecdhe: Type.Optional(Type.String()),
    expose_fd_listeners: Type.Optional(Type.Boolean()),
    force_sslv3: Type.Optional(
      Type.Boolean({
        description:
          'This field is deprecated in favor of sslv3, and will be removed in a future release',
      }),
    ),
    force_strict_sni: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    force_tlsv10: Type.Optional(
      Type.Boolean({
        description:
          'This field is deprecated in favor of tlsv10, and will be removed in a future release',
      }),
    ),
    force_tlsv11: Type.Optional(
      Type.Boolean({
        description:
          'This field is deprecated in favor of tlsv11, and will be removed in a future release',
      }),
    ),
    force_tlsv12: Type.Optional(
      Type.Boolean({
        description:
          'This field is deprecated in favor of tlsv12, and will be removed in a future release',
      }),
    ),
    force_tlsv13: Type.Optional(
      Type.Boolean({
        description:
          'This field is deprecated in favor of tlsv13, and will be removed in a future release',
      }),
    ),
    generate_certificates: Type.Optional(Type.Boolean()),
    gid: Type.Optional(Type.Integer()),
    group: Type.Optional(Type.String()),
    guid_prefix: Type.Optional(Type.String({ pattern: '^[A-Za-z0-9-_.:]+$' })),
    http_hardening: Type.Optional(
      Type.String({
        pattern: '^[^\\s]+$',
        description:
          'Name of the http-hardening profile applied to connections accepted on this bind,\nor "auto" to use no explicit profile.\n',
      }),
    ),
    id: Type.Optional(Type.String()),
    idle_ping: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    interface: Type.Optional(Type.String()),
    ktls: Type.Optional(Type.Union([Type.Literal('on'), Type.Literal('off')])),
    label: Type.Optional(Type.String()),
    level: Type.Optional(
      Type.Union([Type.Literal('user'), Type.Literal('operator'), Type.Literal('admin')], {
        examples: ['user'],
      }),
    ),
    maxconn: Type.Optional(Type.Integer({ examples: [1234] })),
    mode: Type.Optional(Type.String()),
    mss: Type.Optional(Type.String()),
    namespace: Type.Optional(Type.String({ examples: ['app'] })),
    nbconn: Type.Optional(Type.Integer()),
    nice: Type.Optional(Type.Integer({ examples: [1] })),
    no_alpn: Type.Optional(Type.Boolean()),
    no_ca_names: Type.Optional(Type.Boolean()),
    no_sslv3: Type.Optional(
      Type.Boolean({
        description:
          'This field is deprecated in favor of sslv3, and will be removed in a future release',
      }),
    ),
    no_strict_sni: Type.Optional(Type.Boolean()),
    no_tls_tickets: Type.Optional(
      Type.Boolean({
        description:
          'This field is deprecated in favor of tls_tickets, and will be removed in a future release',
      }),
    ),
    no_tlsv10: Type.Optional(
      Type.Boolean({
        description:
          'This field is deprecated in favor of tlsv10, and will be removed in a future release',
      }),
    ),
    no_tlsv11: Type.Optional(
      Type.Boolean({
        description:
          'This field is deprecated in favor of tlsv11, and will be removed in a future release',
      }),
    ),
    no_tlsv12: Type.Optional(
      Type.Boolean({
        description:
          'This field is deprecated in favor of tlsv12, and will be removed in a future release',
      }),
    ),
    no_tlsv13: Type.Optional(
      Type.Boolean({
        description:
          'This field is deprecated in favor of tlsv13, and will be removed in a future release',
      }),
    ),
    npn: Type.Optional(Type.String()),
    prefer_client_ciphers: Type.Optional(Type.Boolean()),
    proto: Type.Optional(Type.String()),
    'quic-cc-algo': Type.Optional(
      Type.Union([
        Type.Literal('cubic'),
        Type.Literal('newreno'),
        Type.Literal('bbr'),
        Type.Literal('nocc'),
      ]),
    ),
    'quic-force-retry': Type.Optional(Type.Boolean()),
    'quic-socket': Type.Optional(
      Type.Union([Type.Literal('connection'), Type.Literal('listener')]),
    ),
    quic_cc_algo_burst_size: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 1024 }), Type.Null()]),
    ),
    quic_cc_algo_max_window: Type.Optional(
      Type.Union([Type.Integer({ minimum: 10, maximum: 4194304 }), Type.Null()]),
    ),
    severity_output: Type.Optional(
      Type.Union([Type.Literal('none'), Type.Literal('number'), Type.Literal('string')], {
        examples: ['none'],
      }),
    ),
    shards: Type.Optional(Type.String({ pattern: '^(by-thread|by-group|[0-9]+)$' })),
    sigalgs: Type.Optional(Type.String()),
    ssl: Type.Optional(Type.Boolean()),
    ssl_cafile: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    ssl_certificate: Type.Optional(
      Type.String({
        pattern: '^[^\\s]+$',
        description:
          "All of the certificates delimited by ':' as mentioned as a crt on the bind line.",
      }),
    ),
    ssl_max_ver: Type.Optional(
      Type.Union([
        Type.Literal('SSLv3'),
        Type.Literal('TLSv1.0'),
        Type.Literal('TLSv1.1'),
        Type.Literal('TLSv1.2'),
        Type.Literal('TLSv1.3'),
      ]),
    ),
    ssl_min_ver: Type.Optional(
      Type.Union([
        Type.Literal('SSLv3'),
        Type.Literal('TLSv1.0'),
        Type.Literal('TLSv1.1'),
        Type.Literal('TLSv1.2'),
        Type.Literal('TLSv1.3'),
      ]),
    ),
    sslv3: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    strict_sni: Type.Optional(Type.Boolean()),
    tcp_md5sig: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    tcp_ss: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
        description:
          'Sets the TCP Save SYN option for all incoming connections instantiated from this listening socket',
      }),
    ),
    tcp_user_timeout: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    tfo: Type.Optional(Type.Boolean()),
    thread: Type.Optional(Type.String()),
    tls_ticket_keys: Type.Optional(Type.String()),
    tls_tickets: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    tlsv10: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    tlsv11: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    tlsv12: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    tlsv13: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    transparent: Type.Optional(Type.Boolean()),
    uid: Type.Optional(Type.String()),
    user: Type.Optional(Type.String()),
    v4v6: Type.Optional(Type.Boolean()),
    v6only: Type.Optional(Type.Boolean()),
    verify: Type.Optional(
      Type.Union([Type.Literal('none'), Type.Literal('optional'), Type.Literal('required')], {
        examples: ['none'],
      }),
    ),
  },
  { ref: 'bind_params', additionalProperties: false },
)

export type BindParams = Static<typeof BindParamsSchema>

export const BindSchema = Type.Intersect(
  [
    BindParamsSchema,
    Type.Object(
      {
        address: Type.Optional(Type.String({ pattern: '^[^\\s]+$', examples: ['127.0.0.1'] })),
        metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
        name: Type.String({ pattern: '^[^\\s]+$' }),
        port: Type.Optional(
          Type.Union([Type.Integer({ minimum: 1, maximum: 65535, examples: [80] }), Type.Null()]),
        ),
        'port-range-end': Type.Optional(
          Type.Union([Type.Integer({ minimum: 1, maximum: 65535, examples: [81] }), Type.Null()]),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'bind', description: 'HAProxy frontend bind configuration' },
)

export type Bind = Static<typeof BindSchema>

export const BindsSchema = Type.Array(BindSchema, {
  ref: 'binds',
  description: 'HAProxy frontend binds array (corresponds to bind directives)',
})

export type Binds = Static<typeof BindsSchema>

export const CacheSchema = Type.Object(
  {
    early_hints: Type.Optional(
      Type.Union([
        Type.Object({
          mode: Type.Union([Type.Literal('on'), Type.Literal('off'), Type.Literal('only')]),
          ratio: Type.Optional(
            Type.Union([Type.Integer({ minimum: 1, maximum: 99 }), Type.Null()]),
          ),
        }),
        Type.Null(),
      ]),
    ),
    max_age: Type.Optional(Type.Integer()),
    max_object_size: Type.Optional(Type.Integer()),
    max_secondary_entries: Type.Optional(Type.Integer()),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    name: Type.String({ pattern: '^[A-Za-z0-9-_.:]+$' }),
    process_vary: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    total_max_size: Type.Optional(Type.Integer({ minimum: 1, maximum: 4095 })),
  },
  { ref: 'cache', description: 'HAPRoxy Cache section' },
)

export type Cache = Static<typeof CacheSchema>

export const CachesSchema = Type.Array(CacheSchema, {
  ref: 'caches',
  description: 'HAProxy caches array',
})

export type Caches = Static<typeof CachesSchema>

export const CaptureSchema = Type.Object(
  {
    length: Type.Integer(),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    type: Type.Union([Type.Literal('request'), Type.Literal('response')]),
  },
  { ref: 'capture' },
)

export type Capture = Static<typeof CaptureSchema>

export const CapturesSchema = Type.Array(CaptureSchema, { ref: 'captures' })

export type Captures = Static<typeof CapturesSchema>

export const ConsulSchema = Type.Object(
  {
    address: Type.String({ pattern: '^[^\\s]+$' }),
    defaults: Type.Optional(
      Type.String({
        description: 'Name of the defaults section to be used in backends created by this service',
      }),
    ),
    description: Type.Optional(Type.String()),
    enabled: Type.Boolean(),
    health_check_policy: Type.Optional(
      Type.Union(
        [Type.Literal('none'), Type.Literal('any'), Type.Literal('all'), Type.Literal('min')],
        {
          description:
            "Defines the health check conditions required for each node to be considered valid for the service.\n  none: all nodes are considered valid\n  any: a node is considered valid if any one health check is 'passing'\n  all: a node is considered valid if all health checks are 'passing'\n  min: a node is considered valid if the number of 'passing' checks is greater or equal to the 'health_check_policy_min' value.\n    If the node has less health checks configured then 'health_check_policy_min' it is considered invalid.",
          default: 'none',
        },
      ),
    ),
    health_check_policy_min: Type.Optional(Type.Integer()),
    id: Type.Optional(
      Type.Union([
        Type.String({ pattern: '^[^\\s]+$', description: 'Auto generated ID.' }),
        Type.Null(),
      ]),
    ),
    mode: Type.Optional(
      Type.Union([Type.Literal('http'), Type.Literal('https')], { default: 'http' }),
    ),
    name: Type.Optional(Type.String()),
    namespace: Type.Optional(Type.String()),
    port: Type.Integer({ minimum: 1, maximum: 65535 }),
    retry_timeout: Type.Integer({
      minimum: 1,
      description: 'Duration in seconds in-between data pulling requests to the consul server',
    }),
    server_slots_base: Type.Optional(Type.Integer({ default: 10 })),
    server_slots_growth_increment: Type.Optional(Type.Integer()),
    server_slots_growth_type: Type.Optional(
      Type.Union([Type.Literal('linear'), Type.Literal('exponential')], { default: 'exponential' }),
    ),
    service_allowlist: Type.Optional(Type.Array(Type.String({ pattern: '^[^\\s]+$' }))),
    service_denylist: Type.Optional(Type.Array(Type.String({ pattern: '^[^\\s]+$' }))),
    service_name_regexp: Type.Optional(
      Type.String({ description: 'Regular expression used to filter services by name.' }),
    ),
    token: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
  },
  {
    ref: 'consul',
    additionalProperties: false,
    description: 'Consul server configuration',
    examples: [{ address: '127.0.0.1', enabled: true, id: '0', port: 90, retry_timeout: 10 }],
  },
)

export type Consul = Static<typeof ConsulSchema>

export const ConsulsSchema = Type.Array(ConsulSchema, {
  ref: 'consuls',
  description: 'Consuls array',
})

export type Consuls = Static<typeof ConsulsSchema>

export const CrtLoadSchema = Type.Object(
  {
    acme: Type.Optional(Type.String({ description: 'ACME section name to use' })),
    alias: Type.Optional(Type.String({ description: 'Certificate alias' })),
    bits: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Number of bits used with generate-dummy and the RSA key type (default 2048)',
        }),
        Type.Null(),
      ]),
    ),
    certificate: Type.String({ description: 'Certificate filename' }),
    curves: Type.Optional(
      Type.String({
        description: 'Curves used with generate-dummy and the ECDSA key type (default P-384)',
      }),
    ),
    domains: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of domains used to generate the certificate with ACME',
      }),
    ),
    generate_dummy: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description:
          'Generate a private key and self-signed certificate at configuration parsing time (default disabled)',
      }),
    ),
    ips: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of IP addresses included as IP SANs in the ACME certificate',
      }),
    ),
    issuer: Type.Optional(Type.String({ description: 'OCSP issuer filename' })),
    jwt: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description:
          'Allow this certificate to be used for JWT validation or decryption (default disabled)',
      }),
    ),
    key: Type.Optional(Type.String({ description: 'Private key filename' })),
    keytype: Type.Optional(
      Type.Union([Type.Literal('RSA'), Type.Literal('ECDSA')], {
        description: 'Private key type used with generate-dummy (default RSA)',
      }),
    ),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    ocsp: Type.Optional(Type.String({ description: 'OCSP response filename' })),
    ocsp_update: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'Automatic OCSP response update',
      }),
    ),
    sctl: Type.Optional(Type.String({ description: 'Signed Certificate Timestamp List filename' })),
  },
  { ref: 'crt_load', description: 'Loads a certificate from a store with options' },
)

export type CrtLoad = Static<typeof CrtLoadSchema>

export const CrtLoadsSchema = Type.Array(CrtLoadSchema, {
  ref: 'crt_loads',
  description: 'List of certificates to load from a Certificate Store',
})

export type CrtLoads = Static<typeof CrtLoadsSchema>

export const CrtStoreBaseSchema = Type.Object(
  {
    crt_base: Type.Optional(
      Type.String({ description: 'Default directory to fetch SSL certificates from' }),
    ),
    key_base: Type.Optional(
      Type.String({ description: 'Default directory to fetch SSL private keys from' }),
    ),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    name: Type.String({ pattern: '^[A-Za-z0-9-_]+$' }),
  },
  {
    ref: 'crt_store_base',
    additionalProperties: false,
    description: 'Storage mechanism to load and store certificates used in the configuration',
  },
)

export type CrtStoreBase = Static<typeof CrtStoreBaseSchema>

export const CrtStoreSchema = Type.Intersect(
  [
    CrtStoreBaseSchema,
    Type.Object({ crt_loads: Type.Optional(Type.Record(Type.String(), CrtLoadSchema)) }),
  ],
  {
    ref: 'crt_store',
    description: 'Storage mechanism to load and store certificates used in the configuration',
  },
)

export type CrtStore = Static<typeof CrtStoreSchema>

export const CrtStoresSchema = Type.Array(CrtStoreSchema, {
  ref: 'crt_stores',
  description: 'List of Certificate Stores',
})

export type CrtStores = Static<typeof CrtStoresSchema>

export const DebugOptionsSchema = Type.Object(
  {
    anonkey: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 4294967295 }), Type.Null()]),
    ),
    counters: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    quick_exit: Type.Optional(Type.Boolean()),
    quiet: Type.Optional(Type.Boolean()),
    stress_level: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 9 }), Type.Null()]),
    ),
    zero_warning: Type.Optional(Type.Boolean()),
  },
  { ref: 'debug_options' },
)

export type DebugOptions = Static<typeof DebugOptionsSchema>

export const DefaultBindSchema = Type.Intersect(
  [
    BindParamsSchema,
    Type.Object({
      metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
      name: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    }),
  ],
  { ref: 'default_bind', description: 'HAProxy default bind configuration' },
)

export type DefaultBind = Static<typeof DefaultBindSchema>

export const MonitorUriSchema = Type.String({ ref: 'monitor_uri' })

export type MonitorUri = Static<typeof MonitorUriSchema>

export const DefaultsBaseSchema = Type.Object(
  {
    abortonclose: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    accept_invalid_http_request: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    accept_invalid_http_response: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    accept_unsafe_violations_in_http_request: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    accept_unsafe_violations_in_http_response: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    adv_check: Type.Optional(
      Type.Union([
        Type.Literal('httpchk'),
        Type.Literal('ldap-check'),
        Type.Literal('mysql-check'),
        Type.Literal('pgsql-check'),
        Type.Literal('redis-check'),
        Type.Literal('smtpchk'),
        Type.Literal('ssl-hello-chk'),
        Type.Literal('tcp-check'),
      ]),
    ),
    allbackups: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    backlog: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    balance: Type.Optional(BalanceSchema),
    check_timeout: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    checkcache: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    clflog: Type.Optional(Type.Boolean()),
    client_fin_timeout: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    client_hs_timeout: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    client_timeout: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    clitcpka: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    clitcpka_cnt: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    clitcpka_idle: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    clitcpka_intvl: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    compression: Type.Optional(CompressionSchema),
    connect_timeout: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    contstats: Type.Optional(Type.Literal('enabled')),
    cookie: Type.Optional(CookieSchema),
    default_backend: Type.Optional(Type.String({ pattern: '^[A-Za-z0-9-_.:]+$' })),
    default_server: Type.Optional(DefaultServerSchema),
    disable_h2_upgrade: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    disabled: Type.Optional(Type.Boolean()),
    dontlog_normal: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    dontlognull: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    dynamic_cookie_key: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    email_alert: Type.Optional(EmailAlertSchema),
    enabled: Type.Optional(Type.Boolean()),
    error_files: Type.Optional(Type.Array(ErrorfileSchema)),
    error_log_format: Type.Optional(Type.String()),
    errorfiles_from_http_errors: Type.Optional(Type.Array(ErrorfilesSchema)),
    errorloc302: Type.Optional(ErrorlocSchema),
    errorloc303: Type.Optional(ErrorlocSchema),
    external_check: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    external_check_command: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    external_check_path: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    forwarded: Type.Optional(ForwardedSchema),
    forwardfor: Type.Optional(ForwardforSchema),
    from: Type.Optional(Type.String({ pattern: '^[A-Za-z0-9-_.:]+$' })),
    fullconn: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    h1_case_adjust_bogus_client: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    h1_case_adjust_bogus_server: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    hash_balance_factor: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    hash_preserve_affinity: Type.Optional(
      Type.Union([Type.Literal('always'), Type.Literal('maxconn'), Type.Literal('maxqueue')]),
    ),
    hash_type: Type.Optional(HashTypeSchema),
    'http-buffer-request': Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    'http-drop-request-trailers': Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    'http-drop-response-trailers': Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    http_connection_mode: Type.Optional(
      Type.Union([
        Type.Literal('httpclose'),
        Type.Literal('http-server-close'),
        Type.Literal('http-keep-alive'),
      ]),
    ),
    http_ignore_probes: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    http_keep_alive_timeout: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    http_no_delay: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    http_pretend_keepalive: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    http_request_timeout: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    http_restrict_req_hdr_names: Type.Optional(
      Type.Union([Type.Literal('preserve'), Type.Literal('delete'), Type.Literal('reject')]),
    ),
    http_reuse: Type.Optional(
      Type.Union([
        Type.Literal('aggressive'),
        Type.Literal('always'),
        Type.Literal('never'),
        Type.Literal('safe'),
      ]),
    ),
    http_send_name_header: Type.Optional(
      Type.Union([Type.String({ description: 'Add the server name to a request' }), Type.Null()]),
    ),
    http_use_proxy_header: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    httpchk_params: Type.Optional(HttpchkParamsSchema),
    httplog: Type.Optional(Type.Boolean()),
    httpslog: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    idle_close_on_response: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    independent_streams: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    load_server_state_from_file: Type.Optional(
      Type.Union([Type.Literal('global'), Type.Literal('local'), Type.Literal('none')]),
    ),
    log_format: Type.Optional(Type.String()),
    log_format_sd: Type.Optional(Type.String()),
    log_health_checks: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    log_separate_errors: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    log_steps: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('accept'),
          Type.Literal('request'),
          Type.Literal('connect'),
          Type.Literal('response'),
          Type.Literal('close'),
          Type.Literal('error'),
          Type.Literal('any'),
        ]),
      ),
    ),
    log_tag: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    logasap: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    max_keep_alive_queue: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Maximum server queue size for maintaining keep-alive connections',
        }),
        Type.Null(),
      ]),
    ),
    max_session_srv_conns: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    maxconn: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    mode: Type.Optional(
      Type.Union([Type.Literal('tcp'), Type.Literal('http'), Type.Literal('log')]),
    ),
    monitor_uri: Type.Optional(MonitorUriSchema),
    mysql_check_params: Type.Optional(MysqlCheckParamsSchema),
    name: Type.String({ pattern: '^[A-Za-z0-9-_.:]+$' }),
    nolinger: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    originalto: Type.Optional(OriginaltoSchema),
    persist: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    persist_rule: Type.Optional(PersistRuleSchema),
    pgsql_check_params: Type.Optional(PgsqlCheckParamsSchema),
    prefer_last_server: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    queue_timeout: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    rate_limit_sessions: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 4294967295 }), Type.Null()]),
    ),
    redispatch: Type.Optional(RedispatchSchema),
    retries: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    retry_on: Type.Optional(
      Type.String({
        description: 'Specify when to attempt to automatically retry a failed request',
      }),
    ),
    server_fin_timeout: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    server_timeout: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    smtpchk_params: Type.Optional(SmtpchkParamsSchema),
    socket_stats: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    source: Type.Optional(SourceSchema),
    splice_auto: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    splice_request: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    splice_response: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    spop_check: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    srvtcpka: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    srvtcpka_cnt: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    srvtcpka_idle: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    srvtcpka_intvl: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    stats_options: Type.Optional(StatsOptionsSchema),
    tarpit_timeout: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    tcp_clflog: Type.Optional(Type.Boolean()),
    tcp_smart_accept: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    tcp_smart_connect: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    tcpka: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    tcplog: Type.Optional(Type.Boolean()),
    transparent: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    tunnel_timeout: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    unique_id_format: Type.Optional(Type.String()),
    unique_id_header: Type.Optional(Type.String()),
    use_small_buffers: Type.Optional(UseSmallBuffersSchema),
  },
  {
    ref: 'defaults_base',
    additionalProperties: false,
    description: 'HAProxy defaults configuration',
  },
)

export type DefaultsBase = Static<typeof DefaultsBaseSchema>

export const QuicInitialRuleSchema = Type.Object(
  {
    cond: Type.Optional(Type.Union([Type.Literal('if'), Type.Literal('unless')])),
    cond_test: Type.Optional(Type.String()),
    log_profile: Type.Optional(Type.String()),
    loggers: Type.Optional(
      Type.Array(Type.String({ pattern: '^[A-Za-z0-9-_.:]+$' }), {
        description: 'Names of the loggers sections to log to instead of the loggers of the proxy.',
      }),
    ),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    type: Type.Union([
      Type.Literal('reject'),
      Type.Literal('accept'),
      Type.Literal('send-retry'),
      Type.Literal('dgram-drop'),
      Type.Literal('do-log'),
    ]),
  },
  {
    ref: 'quic_initial_rule',
    additionalProperties: false,
    description: 'QUIC Initial configuration',
    examples: [{ type: 'reject' }],
  },
)

export type QuicInitialRule = Static<typeof QuicInitialRuleSchema>

export const QuicInitialRulesSchema = Type.Array(QuicInitialRuleSchema, {
  ref: 'quic_initial_rules',
})

export type QuicInitialRules = Static<typeof QuicInitialRulesSchema>

export const DefaultsSchema = Type.Intersect(
  [
    DefaultsBaseSchema,
    Type.Object({
      acl_list: Type.Optional(AclsSchema),
      filter_config_list: Type.Optional(FilterConfigsSchema),
      filter_rule_list: Type.Optional(FilterRulesSchema),
      filter_sequence_list: Type.Optional(FilterSequencesSchema),
      http_after_response_rule_list: Type.Optional(HttpAfterResponseRulesSchema),
      http_check_list: Type.Optional(HttpChecksSchema),
      http_error_rule_list: Type.Optional(HttpErrorRulesSchema),
      http_request_rule_list: Type.Optional(HttpRequestRulesSchema),
      http_response_rule_list: Type.Optional(HttpResponseRulesSchema),
      log_target_list: Type.Optional(LogTargetsSchema),
      quic_initial_rule_list: Type.Optional(QuicInitialRulesSchema),
      tcp_check_rule_list: Type.Optional(TcpChecksSchema),
      tcp_request_rule_list: Type.Optional(TcpRequestRulesSchema),
      tcp_response_rule_list: Type.Optional(TcpResponseRulesSchema),
    }),
  ],
  { ref: 'defaults', description: 'Defaults with all its children resources' },
)

export type Defaults = Static<typeof DefaultsSchema>

export const DefaultsSectionsSchema = Type.Array(DefaultsSchema, {
  ref: 'defaults_sections',
  description: 'HAProxy defaults sections array',
})

export type DefaultsSections = Static<typeof DefaultsSectionsSchema>

export const DeviceAtlasOptionsSchema = Type.Object(
  {
    json_file: Type.Optional(Type.String()),
    log_level: Type.Optional(Type.String()),
    properties_cookie: Type.Optional(Type.String()),
    separator: Type.Optional(Type.String()),
  },
  { ref: 'device_atlas_options' },
)

export type DeviceAtlasOptions = Static<typeof DeviceAtlasOptionsSchema>

export const DgramBindSchema = Type.Object(
  {
    address: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    interface: Type.Optional(Type.String()),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    name: Type.String({ pattern: '^[^\\s]+$' }),
    namespace: Type.Optional(Type.String()),
    port: Type.Optional(Type.Union([Type.Integer({ minimum: 1, maximum: 65535 }), Type.Null()])),
    'port-range-end': Type.Optional(
      Type.Union([Type.Integer({ minimum: 1, maximum: 65535 }), Type.Null()]),
    ),
    transparent: Type.Optional(Type.Boolean()),
  },
  { ref: 'dgram_bind', description: 'HAProxy log forward dgram bind configuration' },
)

export type DgramBind = Static<typeof DgramBindSchema>

export const DgramBindsSchema = Type.Array(DgramBindSchema, {
  ref: 'dgram_binds',
  description: 'HAProxy dgram bind array',
})

export type DgramBinds = Static<typeof DgramBindsSchema>

export const EmailAlertsSchema = Type.Array(EmailAlertSchema, {
  ref: 'email_alerts',
  description: 'Email Alerts array (corresponds to email-alert directives)',
})

export type EmailAlerts = Static<typeof EmailAlertsSchema>

export const EndpointSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'Endpoint description' })),
    title: Type.Optional(Type.String({ description: 'Endpoint title' })),
    url: Type.Optional(Type.String({ description: 'Path to the endpoint' })),
  },
  { ref: 'endpoint', description: 'Endpoint definition' },
)

export type Endpoint = Static<typeof EndpointSchema>

export const EndpointsSchema = Type.Array(EndpointSchema, {
  ref: 'endpoints',
  description: 'Collection of endpoints',
})

export type Endpoints = Static<typeof EndpointsSchema>

export const EnvironmentOptionsSchema = Type.Object(
  {
    presetenv: Type.Optional(
      Type.Array(Type.Object({ name: Type.String(), value: Type.String() })),
    ),
    resetenv: Type.Optional(
      Type.String({ description: 'Remove all environment variables except the ones specified' }),
    ),
    setenv: Type.Optional(Type.Array(Type.Object({ name: Type.String(), value: Type.String() }))),
    unsetenv: Type.Optional(
      Type.String({ description: 'Removes environment variables specified in arguments' }),
    ),
  },
  { ref: 'environment_options' },
)

export type EnvironmentOptions = Static<typeof EnvironmentOptionsSchema>

export const ErrorSchema = Type.Object(
  {
    code: Type.Union([Type.Integer(), Type.Null()]),
    message: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'error', additionalProperties: Type.String(), description: 'API Error' },
)

export type Error = Static<typeof ErrorSchema>

export const FcgiLogStderrSchema = Type.Object(
  {
    address: Type.Optional(Type.String()),
    facility: Type.Optional(Type.String()),
    format: Type.Optional(Type.String()),
    global: Type.Optional(Type.Boolean()),
    len: Type.Optional(Type.Integer()),
    level: Type.Optional(Type.String()),
    minlevel: Type.Optional(Type.String()),
    sample: Type.Optional(Type.Object({ ranges: Type.String(), size: Type.Integer() })),
  },
  {
    ref: 'fcgi_log_stderr',
    description:
      'Enables logging of STDERR messages that the FastCGI application reports.\nIt is an optional setting. By default, HAProxy Enterprise ignores STDERR messages.',
  },
)

export type FcgiLogStderr = Static<typeof FcgiLogStderrSchema>

export const FcgiPassHeaderSchema = Type.Object(
  {
    cond: Type.Optional(Type.Union([Type.Literal('if'), Type.Literal('unless')])),
    cond_test: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
  },
  {
    ref: 'fcgi_pass_header',
    description:
      'Specifies the name of a request header to pass to the FastCGI application.\nOptionally, you can follow it with an ACL-based condition, in which case the FastCGI application evaluates it only if the condition is true.\nMost request headers are already available to the FastCGI application with the prefix "HTTP".\nThus, you only need this directive to pass headers that are purposefully omitted.\nCurrently, the headers "Authorization", "Proxy-Authorization", and hop-by-hop headers are omitted.\nNote that the headers "Content-type" and "Content-length" never pass to the FastCGI application because they are already converted into parameters.',
  },
)

export type FcgiPassHeader = Static<typeof FcgiPassHeaderSchema>

export const FcgiSetParamSchema = Type.Object(
  {
    cond: Type.Optional(Type.Union([Type.Literal('if'), Type.Literal('unless')])),
    cond_test: Type.Optional(Type.String()),
    format: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
  },
  {
    ref: 'fcgi_set_param',
    description:
      'Sets a FastCGI parameter to pass to this application.\nIts value, defined by <format> can take a formatted string, the same as the log directive.\nOptionally, you can follow it with an ACL-based condition, in which case the FastCGI application evaluates it only if the condition is true.',
  },
)

export type FcgiSetParam = Static<typeof FcgiSetParamSchema>

export const FcgiAppBaseSchema = Type.Object(
  {
    docroot: Type.String({
      description:
        'Defines the document root on the remote host. The parameter serves to build the default value of FastCGI parameters SCRIPT_FILENAME and PATH_TRANSLATED. It is a mandatory setting.',
    }),
    get_values: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description:
          'Enables or disables the retrieval of variables related to connection management.',
      }),
    ),
    index: Type.Optional(
      Type.String({
        description:
          'Defines the script name to append after a URI that ends with a slash ("/") to set the default value for the FastCGI parameter SCRIPT_NAME. It is an optional setting.',
      }),
    ),
    keep_conn: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description:
          'Tells the FastCGI application whether or not to keep the connection open after it sends a response. If disabled, the FastCGI application closes the connection after responding to this request.',
      }),
    ),
    log_stderrs: Type.Optional(Type.Array(FcgiLogStderrSchema)),
    max_reqs: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Defines the maximum number of concurrent requests this application can accept. If the FastCGI application retrieves the variable FCGI_MAX_REQS during connection establishment, it can override this option. Furthermore, if the application does not do multiplexing, it will ignore this option.',
        default: 1,
      }),
    ),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    mpxs_conns: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description:
          'Enables or disables the support of connection multiplexing. If the FastCGI application retrieves the variable FCGI_MPXS_CONNS during connection establishment, it can override this option.',
      }),
    ),
    name: Type.String({ pattern: '^[^\\s]+$', description: 'Declares a FastCGI application' }),
    pass_headers: Type.Optional(Type.Array(FcgiPassHeaderSchema)),
    path_info: Type.Optional(
      Type.String({
        description:
          'Defines a regular expression to extract the script-name and the path-info from the URI.\nThus, <regex> must have two captures: the first to capture the script name, and the second to capture the path- info.\nIf not defined, it does not perform matching on the URI, and does not fill the FastCGI parameters PATH_INFO and PATH_TRANSLATED.',
      }),
    ),
    set_params: Type.Optional(Type.Array(FcgiSetParamSchema)),
  },
  { ref: 'fcgi_app_base', description: 'HAProxy FastCGI application configuration' },
)

export type FcgiAppBase = Static<typeof FcgiAppBaseSchema>

export const FcgiAppSchema = Type.Intersect(
  [FcgiAppBaseSchema, Type.Object({ acl_list: Type.Optional(AclsSchema) })],
  { ref: 'fcgi_app', description: 'App with all its children resources' },
)

export type FcgiApp = Static<typeof FcgiAppSchema>

export const FcgiAppsSchema = Type.Array(FcgiAppSchema, { ref: 'fcgi_apps' })

export type FcgiApps = Static<typeof FcgiAppsSchema>

export const FiftyOneDegreesOptionsSchema = Type.Object(
  {
    cache_size: Type.Optional(Type.Integer()),
    data_file: Type.Optional(Type.String()),
    property_name_list: Type.Optional(Type.String()),
    property_separator: Type.Optional(Type.String()),
  },
  { ref: 'fifty_one_degrees_options' },
)

export type FiftyOneDegreesOptions = Static<typeof FiftyOneDegreesOptionsSchema>

export const ForceBeSwitchSchema = Type.Object(
  {
    cond: Type.Union([Type.Literal('if'), Type.Literal('unless')]),
    cond_test: Type.String(),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
  },
  {
    ref: 'force_be_switch',
    description:
      'Allow content switching to select a backend instance even if it is\ndisabled or unpublished. May appear multiple times on a frontend.\n',
  },
)

export type ForceBeSwitch = Static<typeof ForceBeSwitchSchema>

export const ForceBeSwitchesSchema = Type.Array(ForceBeSwitchSchema, { ref: 'force_be_switches' })

export type ForceBeSwitches = Static<typeof ForceBeSwitchesSchema>

export const MonitorFailSchema = Type.Object(
  { cond: Type.Union([Type.Literal('if'), Type.Literal('unless')]), cond_test: Type.String() },
  { ref: 'monitor_fail' },
)

export type MonitorFail = Static<typeof MonitorFailSchema>

export const FrontendBaseSchema = Type.Object(
  {
    abortonclose: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    accept_invalid_http_request: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    accept_unsafe_violations_in_http_request: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    backlog: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    clflog: Type.Optional(Type.Boolean()),
    client_fin_timeout: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    client_hs_timeout: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    client_timeout: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    clitcpka: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    clitcpka_cnt: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    clitcpka_idle: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    clitcpka_intvl: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    compression: Type.Optional(CompressionSchema),
    contstats: Type.Optional(Type.Literal('enabled')),
    default_backend: Type.Optional(Type.String({ pattern: '^[A-Za-z0-9-_.:]+$' })),
    description: Type.Optional(Type.String()),
    disable_h2_upgrade: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    disabled: Type.Optional(Type.Boolean()),
    dontlog_normal: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    dontlognull: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    email_alert: Type.Optional(EmailAlertSchema),
    enabled: Type.Optional(Type.Boolean()),
    error_files: Type.Optional(Type.Array(ErrorfileSchema)),
    error_log_format: Type.Optional(Type.String()),
    errorfiles_from_http_errors: Type.Optional(Type.Array(ErrorfilesSchema)),
    errorloc302: Type.Optional(ErrorlocSchema),
    errorloc303: Type.Optional(ErrorlocSchema),
    forwarded: Type.Optional(ForwardedSchema),
    forwardfor: Type.Optional(ForwardforSchema),
    from: Type.Optional(Type.String({ pattern: '^[A-Za-z0-9-_.:]+$' })),
    guid: Type.Optional(Type.String({ pattern: '^[A-Za-z0-9-_.:]+$' })),
    h1_case_adjust_bogus_client: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    'http-buffer-request': Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    'http-drop-response-trailers': Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    http_connection_mode: Type.Optional(
      Type.Union([
        Type.Literal('httpclose'),
        Type.Literal('http-server-close'),
        Type.Literal('http-keep-alive'),
      ]),
    ),
    http_ignore_probes: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    http_keep_alive_timeout: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    http_no_delay: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    http_request_timeout: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    http_restrict_req_hdr_names: Type.Optional(
      Type.Union([Type.Literal('preserve'), Type.Literal('delete'), Type.Literal('reject')]),
    ),
    http_use_proxy_header: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    httplog: Type.Optional(Type.Boolean()),
    httpslog: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    idle_close_on_response: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    independent_streams: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    log_format: Type.Optional(Type.String()),
    log_format_sd: Type.Optional(Type.String()),
    log_separate_errors: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    log_steps: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('accept'),
          Type.Literal('request'),
          Type.Literal('connect'),
          Type.Literal('response'),
          Type.Literal('close'),
          Type.Literal('error'),
          Type.Literal('any'),
        ]),
      ),
    ),
    log_tag: Type.Optional(Type.String({ pattern: '^[A-Za-z0-9-_.:${}"]+$' })),
    logasap: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    max_session_srv_conns: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    maxconn: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    mode: Type.Optional(Type.Union([Type.Literal('http'), Type.Literal('tcp')])),
    monitor_fail: Type.Optional(MonitorFailSchema),
    monitor_uri: Type.Optional(MonitorUriSchema),
    name: Type.String({ pattern: '^[A-Za-z0-9-_.:]+$' }),
    nolinger: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    originalto: Type.Optional(OriginaltoSchema),
    rate_limit_sessions: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 4294967295 }), Type.Null()]),
    ),
    socket_stats: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    splice_auto: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    splice_request: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    splice_response: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    stats_options: Type.Optional(StatsOptionsSchema),
    stick_table: Type.Optional(ConfigStickTableSchema),
    tarpit_timeout: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    tcp_clflog: Type.Optional(Type.Boolean()),
    tcp_smart_accept: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    tcpka: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    tcplog: Type.Optional(Type.Boolean()),
    unique_id_format: Type.Optional(Type.String()),
    unique_id_header: Type.Optional(Type.String()),
  },
  {
    ref: 'frontend_base',
    additionalProperties: false,
    description: 'HAProxy frontend configuration',
    examples: [
      {
        default_backend: 'test_backend',
        http_connection_mode: 'http-keep-alive',
        maxconn: 2000,
        mode: 'http',
        name: 'test_frontend',
      },
    ],
  },
)

export type FrontendBase = Static<typeof FrontendBaseSchema>

export const SslFrontUseSchema = Type.Object(
  {
    allow_0rtt: Type.Optional(Type.Boolean()),
    alpn: Type.Optional(Type.String()),
    ca_file: Type.Optional(Type.String()),
    certificate: Type.String({ pattern: '^[^\\s]+$', description: 'Certificate filename' }),
    ciphers: Type.Optional(Type.String()),
    ciphersuites: Type.Optional(Type.String()),
    client_sigalgs: Type.Optional(Type.String()),
    crl_file: Type.Optional(Type.String()),
    curves: Type.Optional(Type.String()),
    ecdhe: Type.Optional(Type.String()),
    issuer: Type.Optional(Type.String({ description: 'OCSP issuer filename' })),
    key: Type.Optional(Type.String({ description: 'Private key filename' })),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    no_alpn: Type.Optional(Type.Boolean()),
    no_ca_names: Type.Optional(Type.Boolean()),
    npn: Type.Optional(Type.String()),
    ocsp: Type.Optional(Type.String({ description: 'OCSP response filename' })),
    ocsp_update: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'Automatic OCSP response update',
      }),
    ),
    sctl: Type.Optional(Type.String({ description: 'Signed Certificate Timestamp List filename' })),
    sigalgs: Type.Optional(Type.String()),
    ssl_max_ver: Type.Optional(
      Type.Union([
        Type.Literal('SSLv3'),
        Type.Literal('TLSv1.0'),
        Type.Literal('TLSv1.1'),
        Type.Literal('TLSv1.2'),
        Type.Literal('TLSv1.3'),
      ]),
    ),
    ssl_min_ver: Type.Optional(
      Type.Union([
        Type.Literal('SSLv3'),
        Type.Literal('TLSv1.0'),
        Type.Literal('TLSv1.1'),
        Type.Literal('TLSv1.2'),
        Type.Literal('TLSv1.3'),
      ]),
    ),
    verify: Type.Optional(
      Type.Union([Type.Literal('none'), Type.Literal('optional'), Type.Literal('required')]),
    ),
  },
  { ref: 'ssl_front_use', description: 'Assign a certificate to the current frontend' },
)

export type SslFrontUse = Static<typeof SslFrontUseSchema>

export const SslFrontUsesSchema = Type.Array(SslFrontUseSchema, { ref: 'ssl_front_uses' })

export type SslFrontUses = Static<typeof SslFrontUsesSchema>

export const FrontendSchema = Type.Intersect(
  [
    FrontendBaseSchema,
    Type.Object({
      acl_list: Type.Optional(AclsSchema),
      backend_switching_rule_list: Type.Optional(BackendSwitchingRulesSchema),
      binds: Type.Optional(Type.Record(Type.String(), BindSchema)),
      capture_list: Type.Optional(CapturesSchema),
      filter_config_list: Type.Optional(FilterConfigsSchema),
      filter_list: Type.Optional(FiltersSchema),
      filter_rule_list: Type.Optional(FilterRulesSchema),
      filter_sequence_list: Type.Optional(FilterSequencesSchema),
      force_be_switch_list: Type.Optional(ForceBeSwitchesSchema),
      http_after_response_rule_list: Type.Optional(HttpAfterResponseRulesSchema),
      http_error_rule_list: Type.Optional(HttpErrorRulesSchema),
      http_request_rule_list: Type.Optional(HttpRequestRulesSchema),
      http_response_rule_list: Type.Optional(HttpResponseRulesSchema),
      log_target_list: Type.Optional(LogTargetsSchema),
      quic_initial_rule_list: Type.Optional(QuicInitialRulesSchema),
      ssl_front_use_list: Type.Optional(SslFrontUsesSchema),
      tcp_request_rule_list: Type.Optional(TcpRequestRulesSchema),
    }),
  ],
  { ref: 'frontend', description: 'Frontend with all its children resources' },
)

export type Frontend = Static<typeof FrontendSchema>

export const FrontendsSchema = Type.Array(FrontendSchema, {
  ref: 'frontends',
  description: 'HAProxy frontends array',
})

export type Frontends = Static<typeof FrontendsSchema>

export const GeneralFileSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    file: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    size: Type.Optional(
      Type.Union([Type.Integer({ description: 'File size in bytes.' }), Type.Null()]),
    ),
    storage_name: Type.Optional(Type.String()),
  },
  { ref: 'general_file', description: 'General use file' },
)

export type GeneralFile = Static<typeof GeneralFileSchema>

export const GeneralFilesSchema = Type.Array(GeneralFileSchema, {
  ref: 'general_files',
  description: 'Array of general use files',
})

export type GeneralFiles = Static<typeof GeneralFilesSchema>

export const HttpClientOptionsSchema = Type.Object(
  {
    resolvers_disabled: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    resolvers_id: Type.Optional(Type.String()),
    resolvers_prefer: Type.Optional(Type.Union([Type.Literal('ipv4'), Type.Literal('ipv6')])),
    retries: Type.Optional(Type.Integer()),
    ssl_ca_file: Type.Optional(Type.String()),
    ssl_verify: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal(''), Type.Literal('none'), Type.Literal('required')]),
        Type.Null(),
      ]),
    ),
    timeout_connect: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
  },
  { ref: 'http_client_options' },
)

export type HttpClientOptions = Static<typeof HttpClientOptionsSchema>

export const HttpCodesSchema = Type.Object(
  { value: Type.String({ pattern: '^[a-zA-Z0-9 +\\-,]+$' }) },
  { ref: 'http_codes' },
)

export type HttpCodes = Static<typeof HttpCodesSchema>

export const JwtOptionsSchema = Type.Object(
  {
    allow_none_alg: Type.Optional(
      Type.Boolean({
        description: 'Allow unsigned JWTs using the none algorithm in the jwt_verify converter.',
      }),
    ),
    decrypt_alg_list: Type.Optional(
      Type.String({
        description:
          'Colon-separated list of allowed JWT decryption algorithms; supports ALL and exclusions prefixed with !.',
      }),
    ),
    decrypt_enc_list: Type.Optional(
      Type.String({
        description:
          'Colon-separated list of allowed JWT encryption algorithms; supports ALL and exclusions prefixed with !.',
      }),
    ),
  },
  { ref: 'jwt_options' },
)

export type JwtOptions = Static<typeof JwtOptionsSchema>

export const LuaOptionsSchema = Type.Object(
  {
    load_per_thread: Type.Optional(Type.String()),
    loads: Type.Optional(Type.Array(Type.Object({ file: Type.String({ pattern: '^[^\\s]+$' }) }))),
    prepend_path: Type.Optional(
      Type.Array(
        Type.Object({
          path: Type.String({ pattern: '^[^\\s]+$' }),
          type: Type.Optional(Type.Union([Type.Literal('path'), Type.Literal('cpath')])),
        }),
      ),
    ),
  },
  { ref: 'lua_options' },
)

export type LuaOptions = Static<typeof LuaOptionsSchema>

export const OcspUpdateOptionsSchema = Type.Object(
  {
    disable: Type.Optional(Type.Union([Type.Boolean({ default: false }), Type.Null()])),
    httpproxy: Type.Optional(
      Type.Object({
        address: Type.Optional(Type.String({ pattern: '^[^\\s]+$', examples: ['127.0.0.1'] })),
        port: Type.Optional(
          Type.Union([Type.Integer({ minimum: 1, maximum: 65535, examples: [80] }), Type.Null()]),
        ),
      }),
    ),
    maxdelay: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Sets the maximum interval between two automatic updates of the same OCSP response.This time is expressed in seconds',
        }),
        Type.Null(),
      ]),
    ),
    mindelay: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Sets the minimum interval between two automatic updates of the same OCSP response. This time is expressed in seconds',
        }),
        Type.Null(),
      ]),
    ),
    mode: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
  },
  { ref: 'ocsp_update_options' },
)

export type OcspUpdateOptions = Static<typeof OcspUpdateOptionsSchema>

export const PerformanceOptionsSchema = Type.Object(
  {
    busy_polling: Type.Optional(Type.Boolean()),
    fd_hard_limit: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    max_spread_checks: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    maxcompcpuusage: Type.Optional(Type.Integer()),
    maxcomprate: Type.Optional(
      Type.Integer({ description: 'Maximum per-process input compression rate' }),
    ),
    maxconn: Type.Optional(Type.Integer()),
    maxconnrate: Type.Optional(
      Type.Integer({ description: 'Maximum per-process number of concurrent connections' }),
    ),
    maxpipes: Type.Optional(Type.Integer()),
    maxsessrate: Type.Optional(
      Type.Integer({ description: 'Maximum per-process number of sessions per second' }),
    ),
    maxzlibmem: Type.Optional(
      Type.Integer({
        description: 'Maximum amount of RAM in megabytes per process usable by the zlib',
      }),
    ),
    no_memory_trimming: Type.Optional(
      Type.Boolean({
        description: 'Disables memory trimming (malloc_trim) on memory shortage or reload',
      }),
    ),
    noepoll: Type.Optional(
      Type.Boolean({ description: 'Disable the use of the "epoll" event polling system on Linux' }),
    ),
    noevports: Type.Optional(
      Type.Boolean({
        description:
          'Disable the use of the event ports event polling system on SunOS system derived from Solaris 10 and later',
      }),
    ),
    nogetaddrinfo: Type.Optional(
      Type.Boolean({ description: 'Disable the use of getaddrinfo for name resolving' }),
    ),
    nokqueue: Type.Optional(
      Type.Boolean({ description: 'Disable the use of the "kqueue" event polling system on BSD' }),
    ),
    noktls: Type.Optional(
      Type.Boolean({
        description:
          'Disables the use of ktls. It is equivalent to the command line argument "-dT"',
      }),
    ),
    nopoll: Type.Optional(
      Type.Boolean({ description: 'Disable the use of the "poll" event polling system' }),
    ),
    noreuseport: Type.Optional(Type.Boolean()),
    nosplice: Type.Optional(
      Type.Boolean({
        description: 'Disable the use of kernel tcp splicing between sockets on Linux',
      }),
    ),
    profiling_memory: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'Enable or disables per-function memory profiling',
      }),
    ),
    profiling_tasks: Type.Optional(
      Type.Union([Type.Literal('auto'), Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'Enable or disables per-task CPU profiling',
      }),
    ),
    server_state_base: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    server_state_file: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    spread_checks: Type.Optional(
      Type.Integer({ description: 'Add some randomness in the check interval' }),
    ),
    thread_hard_limit: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'performance_options' },
)

export type PerformanceOptions = Static<typeof PerformanceOptionsSchema>

export const SslOptionsSchema = Type.Object(
  {
    acme_scheduler: Type.Optional(Type.Union([Type.Literal('auto'), Type.Literal('off')])),
    ca_base: Type.Optional(Type.String()),
    crt_base: Type.Optional(Type.String()),
    default_bind_ciphers: Type.Optional(Type.String()),
    default_bind_ciphersuites: Type.Optional(Type.String()),
    default_bind_client_sigalgs: Type.Optional(Type.String()),
    default_bind_curves: Type.Optional(Type.String()),
    default_bind_options: Type.Optional(Type.String()),
    default_bind_sigalgs: Type.Optional(Type.String()),
    default_server_ciphers: Type.Optional(Type.String()),
    default_server_ciphersuites: Type.Optional(Type.String()),
    default_server_client_sigalgs: Type.Optional(Type.String()),
    default_server_curves: Type.Optional(Type.String()),
    default_server_options: Type.Optional(Type.String()),
    default_server_sigalgs: Type.Optional(Type.String()),
    dh_param_file: Type.Optional(Type.String()),
    engines: Type.Optional(
      Type.Array(
        Type.Object({
          algorithms: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          name: Type.String(),
        }),
      ),
    ),
    issuers_chain_path: Type.Optional(Type.String()),
    key_base: Type.Optional(Type.String()),
    load_extra_del_ext: Type.Optional(
      Type.Boolean({
        description:
          'Remove the certificate file extension before appending the extra file extension (foobar.crt loads foobar.key instead of foobar.crt.key)',
      }),
    ),
    load_extra_files: Type.Optional(Type.String()),
    maxsslconn: Type.Optional(
      Type.Integer({ description: 'Maximum per-process number of concurrent SSL connections' }),
    ),
    maxsslrate: Type.Optional(
      Type.Integer({ description: 'Maximum per-process number of SSL sessions per second' }),
    ),
    mode_async: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    passphrase_cmd: Type.Optional(Type.String()),
    propquery: Type.Optional(Type.String()),
    provider: Type.Optional(Type.String()),
    provider_path: Type.Optional(Type.String()),
    security_level: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 5 }), Type.Null()]),
    ),
    server_verify: Type.Optional(Type.Union([Type.Literal('none'), Type.Literal('required')])),
    skip_self_issued_ca: Type.Optional(Type.Boolean()),
  },
  { ref: 'ssl_options' },
)

export type SslOptions = Static<typeof SslOptionsSchema>

export const TuneBufferOptionsSchema = Type.Object(
  {
    buffers_limit: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    buffers_reserve: Type.Optional(Type.Integer({ minimum: 2 })),
    bufsize: Type.Optional(Type.Integer()),
    bufsize_large: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Size in bytes of large buffers. By default, support for large buffers is not enabled.',
        }),
        Type.Null(),
      ]),
    ),
    bufsize_small: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description: 'Size of small buffers (for memory-restrained situations)',
        }),
        Type.Null(),
      ]),
    ),
    pipesize: Type.Optional(Type.Integer()),
    rcvbuf_backend: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    rcvbuf_client: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    rcvbuf_frontend: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    rcvbuf_server: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    recv_enough: Type.Optional(Type.Integer()),
    sndbuf_backend: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    sndbuf_client: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    sndbuf_frontend: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    sndbuf_server: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'tune_buffer_options' },
)

export type TuneBufferOptions = Static<typeof TuneBufferOptionsSchema>

export const TuneLuaOptionsSchema = Type.Object(
  {
    bool_sample_conversion: Type.Optional(
      Type.Union([Type.Literal('normal'), Type.Literal('pre-3.1-bug')]),
    ),
    burst_timeout: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    forced_yield: Type.Optional(Type.Integer()),
    log_loggers: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    log_stderr: Type.Optional(
      Type.Union([Type.Literal('auto'), Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    maxmem: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    openlibs: Type.Optional(
      Type.String({
        description:
          'Selects which Lua standard libraries are loaded. Accepts "all", "none", or a comma-separated list of: table, io, os, string, math, utf8, package, debug.',
      }),
    ),
    service_timeout: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    session_timeout: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    task_timeout: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
  },
  { ref: 'tune_lua_options' },
)

export type TuneLuaOptions = Static<typeof TuneLuaOptionsSchema>

export const TuneOptionsSchema = Type.Object(
  {
    applet_zero_copy_forwarding: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'Enables of disabled the zero-copy forwarding of data for the applets',
      }),
    ),
    cli_max_payload_size: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Maximum size in bytes allowed for the payload passed to a command on the CLI',
        }),
        Type.Null(),
      ]),
    ),
    comp_maxlevel: Type.Optional(Type.Integer()),
    defaults_purge: Type.Optional(Type.Boolean()),
    disable_fast_forward: Type.Optional(Type.Boolean()),
    disable_zero_copy_forwarding: Type.Optional(Type.Boolean()),
    epoll_mask_events: Type.Optional(
      Type.Array(Type.Union([Type.Literal('err'), Type.Literal('hup'), Type.Literal('rdhup')])),
    ),
    events_max_events_at_once: Type.Optional(Type.Integer({ minimum: 1, maximum: 10000 })),
    fail_alloc: Type.Optional(Type.Boolean()),
    fd_edge_triggered: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    glitches_kill_cpu_usage: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 100 }), Type.Null()]),
    ),
    h1_be_glitches_threshold: Type.Optional(Type.Integer({ minimum: 0 })),
    h1_fe_glitches_threshold: Type.Optional(Type.Integer({ minimum: 0 })),
    h1_zero_copy_fwd_recv: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'enable or disable the zero-copy receives of data for the HTTP/1 multiplexer',
      }),
    ),
    h1_zero_copy_fwd_send: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'enable or disable the zero-copy sends of data for the HTTP/1 multiplexer',
      }),
    ),
    h2_be_glitches_threshold: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Automatically kill a backend connection past a number of glitches',
        }),
        Type.Null(),
      ]),
    ),
    h2_be_initial_window_size: Type.Optional(
      Type.Integer({ description: 'Initial window size for outgoing connections' }),
    ),
    h2_be_max_concurrent_streams: Type.Optional(
      Type.Integer({ description: 'Maximum number of concurrent streams per outgoing connection' }),
    ),
    h2_be_max_frames_at_once: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of HTTP/2 incoming frames processed at once on a backend connection',
      }),
    ),
    h2_be_rxbuf: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'HTTP/2 receive buffer size for outgoing connections' }),
        Type.Null(),
      ]),
    ),
    h2_fe_glitches_threshold: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Automatically kill a frontend connection past a number of glitches',
        }),
        Type.Null(),
      ]),
    ),
    h2_fe_initial_window_size: Type.Optional(
      Type.Integer({ description: 'Initial window size for incoming connections' }),
    ),
    h2_fe_max_concurrent_streams: Type.Optional(
      Type.Integer({ description: 'Maximum number of concurrent streams per incoming connection' }),
    ),
    h2_fe_max_frames_at_once: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of HTTP/2 incoming frames processed at once on a frontend connection',
      }),
    ),
    h2_fe_max_rst_at_once: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of HTTP/2 incoming RST_STREAM frames processed at once on a frontend connection',
      }),
    ),
    h2_fe_max_total_streams: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Maximum number of total streams processed per incoming HTTP/2 connection',
        }),
        Type.Null(),
      ]),
    ),
    h2_fe_rxbuf: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'HTTP/2 receive buffer size for incoming connections' }),
        Type.Null(),
      ]),
    ),
    h2_header_table_size: Type.Optional(Type.Integer({ maximum: 65535 })),
    h2_initial_window_size: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    h2_log_errors: Type.Optional(
      Type.Union([Type.Literal('none'), Type.Literal('connection'), Type.Literal('stream')], {
        description: 'Level of HTTP/2 demultiplexer errors that will generate a log',
      }),
    ),
    h2_max_concurrent_streams: Type.Optional(Type.Integer()),
    h2_max_frame_size: Type.Optional(Type.Integer()),
    h2_zero_copy_fwd_send: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'enable or disable the zero-copy sends of data for the HTTP/2 multiplexer',
      }),
    ),
    http_cookielen: Type.Optional(Type.Integer()),
    http_logurilen: Type.Optional(Type.Integer()),
    http_maxhdr: Type.Optional(Type.Integer({ minimum: 1, maximum: 32767 })),
    idle_pool_shared: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled'), Type.Literal('full')]),
    ),
    idletimer: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 65535 }), Type.Null()]),
    ),
    listener_default_shards: Type.Optional(
      Type.Union([Type.Literal('by-process'), Type.Literal('by-thread'), Type.Literal('by-group')]),
    ),
    listener_multi_queue: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    max_checks_per_thread: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    max_rules_at_once: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    maxaccept: Type.Optional(Type.Integer()),
    maxpollevents: Type.Optional(Type.Integer()),
    maxrewrite: Type.Optional(Type.Integer()),
    memory_hot_size: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    notsent_lowat_client: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    notsent_lowat_server: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    pattern_cache_size: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    peers_max_updates_at_once: Type.Optional(
      Type.Integer({ description: 'Maximum number of stick-table updates at once' }),
    ),
    pool_high_fd_ratio: Type.Optional(Type.Integer()),
    pool_low_fd_ratio: Type.Optional(Type.Integer()),
    pt_zero_copy_forwarding: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description:
          'enable or disable the zero-copy forwarding of data for the pass-through multiplexer',
      }),
    ),
    renice_runtime: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -20,
          maximum: 19,
          description: 'Scheduling priority applied after the configuration parsing',
        }),
        Type.Null(),
      ]),
    ),
    renice_startup: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -20,
          maximum: 19,
          description: 'Scheduling priority applied before the rest of the configuration',
        }),
        Type.Null(),
      ]),
    ),
    ring_queues: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Number of write queues in front of ring buffers' }),
        Type.Null(),
      ]),
    ),
    runqueue_depth: Type.Optional(Type.Integer()),
    sched_low_latency: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    stick_counters: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    streams_elasticity: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Target ratio of streams per frontend connection relative to the maximum number of concurrent connections',
        }),
        Type.Null(),
      ]),
    ),
    takeover_other_tg_connections: Type.Optional(
      Type.Union([Type.Literal('none'), Type.Literal('restricted'), Type.Literal('full')]),
    ),
  },
  { ref: 'tune_options' },
)

export type TuneOptions = Static<typeof TuneOptionsSchema>

export const TuneQuicOptionsSchema = Type.Object(
  {
    be_cc_cubic_min_losses: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            'Number of lost packets needed for Cubic to consider a loss event on QUIC backend connections',
        }),
        Type.Null(),
      ]),
    ),
    be_cc_hystart: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'Enables or disables the HyStart++ algorithm on QUIC backend connections',
      }),
    ),
    be_cc_max_frame_loss: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Number of times a single QUIC frame can be marked as lost before a backend connection is closed',
        }),
        Type.Null(),
      ]),
    ),
    be_cc_max_win_size: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Maximum congestion window size of a QUIC backend connection',
        }),
        Type.Null(),
      ]),
    ),
    be_cc_reorder_ratio: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 100,
          description:
            'Ratio applied to the packet reordering threshold on QUIC backend connections',
        }),
        Type.Null(),
      ]),
    ),
    be_max_idle_timeout: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'QUIC max_idle_timeout transport parameter on the backend side',
        }),
        Type.Null(),
      ]),
    ),
    be_sec_glitches_threshold: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Automatically kill a QUIC backend connection past a number of glitches',
        }),
        Type.Null(),
      ]),
    ),
    be_stream_data_ratio: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 100,
          description:
            'Limit of the data bytes in flight per stream, as a percentage of the QUIC backend stream rxbuf',
        }),
        Type.Null(),
      ]),
    ),
    be_stream_max_concurrent: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Maximum number of concurrent bidirectional streams per QUIC backend connection',
        }),
        Type.Null(),
      ]),
    ),
    be_stream_rxbuf: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Limit of the data bytes in flight over a QUIC backend connection',
        }),
        Type.Null(),
      ]),
    ),
    be_tx_pacing: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'Enables or disables pacing for QUIC emission on the backend side',
      }),
    ),
    be_tx_udp_gso: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'Enables or disables UDP GSO for QUIC emission on the backend side',
      }),
    ),
    fe_cc_cubic_min_losses: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            'Number of lost packets needed for Cubic to consider a loss event on QUIC frontend connections',
        }),
        Type.Null(),
      ]),
    ),
    fe_cc_hystart: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'Enables or disables the HyStart++ algorithm on QUIC frontend connections',
      }),
    ),
    fe_cc_max_frame_loss: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Number of times a single QUIC frame can be marked as lost before a frontend connection is closed',
        }),
        Type.Null(),
      ]),
    ),
    fe_cc_max_win_size: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Maximum congestion window size of a QUIC frontend connection',
        }),
        Type.Null(),
      ]),
    ),
    fe_cc_reorder_ratio: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 100,
          description:
            'Ratio applied to the packet reordering threshold on QUIC frontend connections',
        }),
        Type.Null(),
      ]),
    ),
    fe_max_idle_timeout: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'QUIC max_idle_timeout transport parameter on the frontend side',
        }),
        Type.Null(),
      ]),
    ),
    fe_sec_glitches_threshold: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Automatically kill a QUIC frontend connection past a number of glitches',
        }),
        Type.Null(),
      ]),
    ),
    fe_sec_retry_threshold: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Number of half open connections past which QUIC Retry is enabled on all listeners',
        }),
        Type.Null(),
      ]),
    ),
    fe_sock_per_conn: Type.Optional(
      Type.Union([Type.Literal('default-on'), Type.Literal('force-off')], {
        description:
          'Whether QUIC frontend connections allocate a dedicated socket or share the listener one',
      }),
    ),
    fe_stream_data_ratio: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 100,
          description:
            'Limit of the data bytes in flight per stream, as a percentage of the QUIC frontend stream rxbuf',
        }),
        Type.Null(),
      ]),
    ),
    fe_stream_max_concurrent: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Maximum number of concurrent bidirectional streams per QUIC frontend connection',
        }),
        Type.Null(),
      ]),
    ),
    fe_stream_rxbuf: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Limit of the data bytes in flight over a QUIC frontend connection',
        }),
        Type.Null(),
      ]),
    ),
    fe_tx_pacing: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'Enables or disables pacing for QUIC emission on the frontend side',
      }),
    ),
    fe_tx_udp_gso: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'Enables or disables UDP GSO for QUIC emission on the frontend side',
      }),
    ),
    frontend_max_idle_timeout: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'This field is deprecated in favor of fe_max_idle_timeout, which takes precedence when both are set, and will be removed in a future release',
        }),
        Type.Null(),
      ]),
    ),
    frontend_max_streams_bidi: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'This field is deprecated in favor of fe_stream_max_concurrent, which takes precedence when both are set, and will be removed in a future release',
        }),
        Type.Null(),
      ]),
    ),
    frontend_max_tx_memory: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'This field is deprecated in favor of mem_tx_max, which takes precedence when both are set, and will be removed in a future release',
        }),
        Type.Null(),
      ]),
    ),
    frontend_stream_max_total: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Maximum number of requests handled by a single QUIC frontend connection before graceful shutdown',
        }),
        Type.Null(),
      ]),
    ),
    listen: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description:
          'Enables or disables the QUIC listeners, which are still created when disabled but do not receive datagrams',
      }),
    ),
    max_frame_loss: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'This field is deprecated in favor of fe_cc_max_frame_loss, which takes precedence when both are set, and will be removed in a future release',
        }),
        Type.Null(),
      ]),
    ),
    mem_tx_max: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Maximum amount of memory usable by the QUIC stack for emission',
        }),
        Type.Null(),
      ]),
    ),
    reorder_ratio: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 100,
          description:
            'This field is deprecated in favor of fe_cc_reorder_ratio, which takes precedence when both are set, and will be removed in a future release',
        }),
        Type.Null(),
      ]),
    ),
    retry_threshold: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'This field is deprecated in favor of fe_sec_retry_threshold, which takes precedence when both are set, and will be removed in a future release',
        }),
        Type.Null(),
      ]),
    ),
    sec_stateless_reset_rate: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Maximum number of QUIC Stateless Reset packets emitted per second across all threads',
        }),
        Type.Null(),
      ]),
    ),
    socket_owner: Type.Optional(
      Type.Union([Type.Literal('listener'), Type.Literal('connection')], {
        description:
          'This field is deprecated in favor of fe_sock_per_conn, which takes precedence when both are set, and will be removed in a future release. The value connection maps to default-on and listener to force-off',
      }),
    ),
    zero_copy_fwd_send: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'Enables or disables the zero-copy sends for the QUIC multiplexer',
      }),
    ),
  },
  { ref: 'tune_quic_options' },
)

export type TuneQuicOptions = Static<typeof TuneQuicOptionsSchema>

export const TuneSslOptionsSchema = Type.Object(
  {
    cachesize: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    capture_buffer_size: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    certificate_compression: Type.Optional(
      Type.Union([Type.Literal('auto'), Type.Literal('disabled')]),
    ),
    ctx_cache_size: Type.Optional(Type.Integer()),
    default_dh_param: Type.Optional(Type.Integer()),
    force_private_cache: Type.Optional(Type.Boolean()),
    hard_maxrecord: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 2147483647 }), Type.Null()]),
    ),
    keylog: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    lifetime: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    maxrecord: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ocsp_update_max_delay: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'SSL Maximum Interval Between Two Automatic Updates of the same OCSP Response',
        }),
        Type.Null(),
      ]),
    ),
    ocsp_update_min_delay: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'SSL Minimum Interval Between Two Automatic Updates of the same OCSP Response',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'tune_ssl_options' },
)

export type TuneSslOptions = Static<typeof TuneSslOptionsSchema>

export const TuneVarsOptionsSchema = Type.Object(
  {
    global_max_size: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    proc_max_size: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    reqres_max_size: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    sess_max_size: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    txn_max_size: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'tune_vars_options' },
)

export type TuneVarsOptions = Static<typeof TuneVarsOptionsSchema>

export const TuneZlibOptionsSchema = Type.Object(
  {
    memlevel: Type.Optional(Type.Integer({ minimum: 1, maximum: 9 })),
    windowsize: Type.Optional(Type.Integer({ minimum: 8, maximum: 15 })),
  },
  { ref: 'tune_zlib_options' },
)

export type TuneZlibOptions = Static<typeof TuneZlibOptionsSchema>

export const WurflOptionsSchema = Type.Object(
  {
    cache_size: Type.Optional(Type.Integer({ description: 'Sets the WURFL Useragent cache size' })),
    data_file: Type.Optional(Type.String({ description: 'The path of the WURFL data file' })),
    information_list: Type.Optional(
      Type.String({ description: 'A space-delimited list of WURFL capabilities' }),
    ),
    information_list_separator: Type.Optional(
      Type.String({
        description:
          'A char that will be used to separate values in a response header containing WURFL results',
      }),
    ),
    patch_file: Type.Optional(Type.String({ description: 'A list of WURFL patch file paths' })),
  },
  { ref: 'wurfl_options' },
)

export type WurflOptions = Static<typeof WurflOptionsSchema>

export const GlobalBaseSchema = Type.Object(
  {
    chroot: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    close_spread_time: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    cluster_secret: Type.Optional(Type.String()),
    cpu_affinity: Type.Optional(
      Type.Object(
        {
          affinity: Type.Union([
            Type.Literal('per-core'),
            Type.Literal('per-group'),
            Type.Literal('auto'),
            Type.Literal('per-thread'),
            Type.Literal('per-ccx'),
          ]),
          argument: Type.Optional(
            Type.Union([Type.Literal('auto'), Type.Literal('loose')], {
              description: 'Optional argument used together with the per-group affinity.',
            }),
          ),
        },
        {
          description:
            'Defines how threads are bound to cpus. Mirrors the HAProxy 3.4 cpu-affinity directive.\n',
        },
      ),
    ),
    cpu_maps: Type.Optional(
      Type.Array(Type.Object({ cpu_set: Type.String(), process: Type.String() })),
    ),
    cpu_policy: Type.Optional(
      Type.Union([
        Type.Literal('none'),
        Type.Literal('efficiency'),
        Type.Literal('first-usable-node'),
        Type.Literal('group-by-2-ccx'),
        Type.Literal('group-by-2-clusters'),
        Type.Literal('group-by-3-ccx'),
        Type.Literal('group-by-3-clusters'),
        Type.Literal('group-by-4-ccx'),
        Type.Literal('group-by-4-cluster'),
        Type.Literal('group-by-ccx'),
        Type.Literal('group-by-cluster'),
        Type.Literal('performance'),
        Type.Literal('resource'),
      ]),
    ),
    cpu_set: Type.Optional(
      Type.Array(
        Type.Object({
          directive: Type.Union([
            Type.Literal('reset'),
            Type.Literal('drop-cpu'),
            Type.Literal('only-cpu'),
            Type.Literal('drop-node'),
            Type.Literal('only-node'),
            Type.Literal('drop-cluster'),
            Type.Literal('only-cluster'),
            Type.Literal('drop-core'),
            Type.Literal('only-core'),
            Type.Literal('drop-thread'),
            Type.Literal('only-thread'),
          ]),
          set: Type.Optional(Type.String()),
        }),
      ),
    ),
    daemon: Type.Optional(Type.Boolean()),
    debug_options: Type.Optional(DebugOptionsSchema),
    default_path: Type.Optional(
      Type.Object({
        path: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
        type: Type.Union([
          Type.Literal('current'),
          Type.Literal('config'),
          Type.Literal('parent'),
          Type.Literal('origin'),
        ]),
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Text that describes the instance' })),
    device_atlas_options: Type.Optional(DeviceAtlasOptionsSchema),
    dns_accept_family: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    environment_options: Type.Optional(EnvironmentOptionsSchema),
    expose_deprecated_directives: Type.Optional(Type.Boolean()),
    expose_experimental_directives: Type.Optional(Type.Boolean()),
    external_check: Type.Optional(Type.Boolean()),
    fifty_one_degrees_options: Type.Optional(FiftyOneDegreesOptionsSchema),
    filter_api: Type.Optional(
      Type.Union([Type.Literal('default'), Type.Literal('downgrade-to-legacy')]),
    ),
    force_cfg_parser_pause: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'Pause the configuration parser to simulate long reloads',
        }),
        Type.Null(),
      ]),
    ),
    gid: Type.Optional(Type.Integer()),
    grace: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'Defines a delay between SIGUSR1 and real soft-stop',
        }),
        Type.Null(),
      ]),
    ),
    group: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    h1_accept_payload_with_any_method: Type.Optional(Type.Boolean()),
    h1_case_adjust: Type.Optional(
      Type.Array(Type.Object({ from: Type.String(), to: Type.String() })),
    ),
    h1_case_adjust_file: Type.Optional(Type.String()),
    h1_do_not_close_on_insecure_transfer_encoding: Type.Optional(Type.Boolean()),
    h2_workaround_bogus_websocket_clients: Type.Optional(Type.Boolean()),
    hard_stop_after: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    harden: Type.Optional(
      Type.Object({
        reject_privileged_ports: Type.Optional(
          Type.Object({
            quic: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
            tcp: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
          }),
        ),
      }),
    ),
    http_client_options: Type.Optional(HttpClientOptionsSchema),
    http_err_codes: Type.Optional(
      Type.Array(HttpCodesSchema, {
        description: 'Replace, reduce or extend the list of status codes that define an error',
      }),
    ),
    http_fail_codes: Type.Optional(
      Type.Array(HttpCodesSchema, {
        description: 'Replace, reduce or extend the list of status codes that define a failure',
      }),
    ),
    insecure_fork_wanted: Type.Optional(Type.Boolean()),
    insecure_setuid_wanted: Type.Optional(Type.Boolean()),
    jwt_options: Type.Optional(JwtOptionsSchema),
    limited_quic: Type.Optional(Type.Boolean()),
    localpeer: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    log_send_hostname: Type.Optional(
      Type.Object({
        enabled: Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
        param: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
      }),
    ),
    log_tag: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    lua_options: Type.Optional(LuaOptionsSchema),
    'master-worker': Type.Optional(Type.Boolean()),
    max_threads_per_group: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            'Defines the maximum number of threads in a thread group. The minimum value is\n1 and the maximum value is 64 on 64-bit systems (32 on 32-bit systems).\n',
        }),
        Type.Null(),
      ]),
    ),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    mworker_max_reloads: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'The number of times a worker can survive a reload',
        }),
        Type.Null(),
      ]),
    ),
    nbthread: Type.Optional(Type.Integer()),
    no_quic: Type.Optional(Type.Boolean({ description: 'Disable the use of the QUIC protocol' })),
    node: Type.Optional(Type.String()),
    numa_cpu_mapping: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    ocsp_update_options: Type.Optional(OcspUpdateOptionsSchema),
    performance_options: Type.Optional(PerformanceOptionsSchema),
    pidfile: Type.Optional(Type.String()),
    pp2_never_send_local: Type.Optional(Type.Boolean()),
    prealloc_fd: Type.Optional(Type.Boolean()),
    runtime_apis: Type.Optional(
      Type.Array(
        Type.Intersect([
          BindParamsSchema,
          Type.Object({
            address: Type.String({ pattern: '^[^\\s]+$' }),
            name: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
          }),
        ]),
      ),
    ),
    set_dumpable: Type.Optional(Type.Boolean()),
    set_var: Type.Optional(Type.Array(Type.Object({ expr: Type.String(), name: Type.String() }))),
    set_var_fmt: Type.Optional(
      Type.Array(Type.Object({ format: Type.String(), name: Type.String() })),
    ),
    setcap: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    shm_stats_file: Type.Optional(
      Type.String({
        pattern: '^[^\\s]+$',
        description: 'Shared Memory Statistics File (EXPERIMENTAL)',
      }),
    ),
    shm_stats_file_max_objects: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Maximum number of objects the shared memory used for shared counters will be able to store per thread group. (EXPERIMENTAL)',
        }),
        Type.Null(),
      ]),
    ),
    ssl_options: Type.Optional(SslOptionsSchema),
    stats_calculate_max_counters: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description:
          'Activates or deactivates the calculation of stats max counters.\nDefaults to enabled in HAProxy.\n',
      }),
    ),
    stats_file: Type.Optional(Type.String()),
    stats_maxconn: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    stats_timeout: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    strict_limits: Type.Optional(Type.Boolean()),
    thread_group_lines: Type.Optional(
      Type.Array(Type.Object({ group: Type.String(), num_or_range: Type.String() })),
    ),
    thread_groups: Type.Optional(Type.Integer()),
    tune_buffer_options: Type.Optional(TuneBufferOptionsSchema),
    tune_lua_options: Type.Optional(TuneLuaOptionsSchema),
    tune_options: Type.Optional(TuneOptionsSchema),
    tune_quic_options: Type.Optional(TuneQuicOptionsSchema),
    tune_ssl_options: Type.Optional(TuneSslOptionsSchema),
    tune_vars_options: Type.Optional(TuneVarsOptionsSchema),
    tune_zlib_options: Type.Optional(TuneZlibOptionsSchema),
    uid: Type.Optional(Type.Integer()),
    ulimit_n: Type.Optional(Type.Integer()),
    user: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    warn_blocked_traffic_after: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description: 'Delay after which a stuck task triggers a warning',
        }),
        Type.Null(),
      ]),
    ),
    wurfl_options: Type.Optional(WurflOptionsSchema),
  },
  { ref: 'global_base', additionalProperties: false, description: 'HAProxy global configuration' },
)

export type GlobalBase = Static<typeof GlobalBaseSchema>

export const GlobalSchema = Type.Intersect(
  [GlobalBaseSchema, Type.Object({ log_target_list: Type.Optional(LogTargetsSchema) })],
  { ref: 'global', description: 'Frontend with all its children resources' },
)

export type Global = Static<typeof GlobalSchema>

export const GroupSchema = Type.Object(
  {
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    name: Type.String({ pattern: '^[A-Za-z0-9-_.:${}"]+$' }),
    users: Type.Optional(Type.String()),
  },
  { ref: 'group', description: 'HAProxy userlist group' },
)

export type Group = Static<typeof GroupSchema>

export const GroupsSchema = Type.Array(GroupSchema, {
  ref: 'groups',
  description: 'HAProxy userlist groups array',
})

export type Groups = Static<typeof GroupsSchema>

export const HealthSchema = Type.Object(
  {
    haproxy: Type.Optional(
      Type.Union([Type.Literal('up'), Type.Literal('down'), Type.Literal('unknown')]),
    ),
  },
  { ref: 'health' },
)

export type Health = Static<typeof HealthSchema>

export const HealthCheckSchema = Type.Object({}, { ref: 'health_check' })

export type HealthCheck = Static<typeof HealthCheckSchema>

export const HealthChecksSchema = Type.Array(HealthCheckSchema, { ref: 'health_checks' })

export type HealthChecks = Static<typeof HealthChecksSchema>

export const HealthcheckBaseSchema = Type.Object(
  {
    httpchk_params: Type.Optional(HttpchkParamsSchema),
    mysql_check_params: Type.Optional(MysqlCheckParamsSchema),
    name: Type.String({ pattern: '^[A-Za-z0-9-_.:]+$' }),
    pgsql_check_params: Type.Optional(PgsqlCheckParamsSchema),
    smtpchk_params: Type.Optional(SmtpchkParamsSchema),
    type: Type.Optional(
      Type.Union([
        Type.Literal('httpchk'),
        Type.Literal('ldap-check'),
        Type.Literal('mysql-check'),
        Type.Literal('pgsql-check'),
        Type.Literal('redis-check'),
        Type.Literal('smtpchk'),
        Type.Literal('spop-check'),
        Type.Literal('ssl-hello-chk'),
        Type.Literal('tcp-check'),
      ]),
    ),
  },
  { ref: 'healthcheck_base', description: "HealthCheck with all it's children resources" },
)

export type HealthcheckBase = Static<typeof HealthcheckBaseSchema>

export const HealthcheckSchema = Type.Intersect(
  [
    HealthcheckBaseSchema,
    Type.Object({
      http_check_list: Type.Optional(HttpChecksSchema),
      tcp_check_list: Type.Optional(TcpChecksSchema),
    }),
  ],
  { ref: 'healthcheck', description: "HealthCheck with all it's children resources" },
)

export type Healthcheck = Static<typeof HealthcheckSchema>

export const HealthchecksSchema = Type.Array(HealthcheckSchema, {
  ref: 'healthchecks',
  description: 'HAProxy healthchecks array',
})

export type Healthchecks = Static<typeof HealthchecksSchema>

export const HttpErrorsSectionSchema = Type.Object(
  {
    error_files: Type.Array(ErrorfileSchema),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    name: Type.String({ pattern: '^[A-Za-z0-9-_]+$' }),
  },
  {
    ref: 'http_errors_section',
    additionalProperties: false,
    description: 'A globally declared group of HTTP errors',
    examples: [
      {
        error_files: [
          { code: 400, name: '/etc/haproxy/errorfiles/site1/400.http' },
          { code: 404, name: '/etc/haproxy/errorfiles/site1/404.http' },
        ],
        name: 'website-1',
      },
    ],
  },
)

export type HttpErrorsSection = Static<typeof HttpErrorsSectionSchema>

export const HttpErrorsSectionsSchema = Type.Array(HttpErrorsSectionSchema, {
  ref: 'http_errors_sections',
  description: 'An array of HAProxy http-error sections',
})

export type HttpErrorsSections = Static<typeof HttpErrorsSectionsSchema>

export const HttpHardeningSchema = Type.Object(
  {
    all: Type.Optional(
      Type.Union([Type.Literal('on'), Type.Literal('off')], {
        description: 'Enables or disables every hardening check.',
      }),
    ),
    all_delete: Type.Optional(
      Type.Union([Type.Literal('on'), Type.Literal('off')], {
        description: 'Enables or disables every delete check.',
      }),
    ),
    all_reject: Type.Optional(
      Type.Union([Type.Literal('on'), Type.Literal('off')], {
        description: 'Enables or disables every reject check.',
      }),
    ),
    delete_all_trailer_fields: Type.Optional(
      Type.Union([Type.Literal('on'), Type.Literal('off')], {
        description: 'Deletes all trailer fields.',
      }),
    ),
    delete_underscore_in_header_name: Type.Optional(
      Type.Union([Type.Literal('on'), Type.Literal('off')], {
        description: 'Deletes header fields whose name contains an underscore.',
      }),
    ),
    delete_underscore_in_trailer_name: Type.Optional(
      Type.Union([Type.Literal('on'), Type.Literal('off')], {
        description: 'Deletes trailer fields whose name contains an underscore.',
      }),
    ),
    delete_unregistered_header_fields: Type.Optional(
      Type.Union([Type.Literal('on'), Type.Literal('off')], {
        description: 'Deletes unregistered header fields.',
      }),
    ),
    delete_unregistered_trailer_fields: Type.Optional(
      Type.Union([Type.Literal('on'), Type.Literal('off')], {
        description: 'Deletes unregistered trailer fields.',
      }),
    ),
    from: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z0-9-_.:]+$',
        description: 'Profile whose settings are copied when this profile is declared.',
      }),
    ),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    name: Type.String({
      pattern: '^[A-Za-z0-9-_.:]+$',
      description:
        'Name of the HTTP hardening profile. The reserved name "auto" cannot be declared.',
    }),
    reject_content_length_leading_zero: Type.Optional(
      Type.Union([Type.Literal('on'), Type.Literal('off')], {
        description: 'Rejects a Content-Length value with a leading zero.',
      }),
    ),
    reject_content_length_with_te: Type.Optional(
      Type.Union([Type.Literal('on'), Type.Literal('off')], {
        description: 'Rejects a message carrying both Content-Length and Transfer-Encoding.',
      }),
    ),
    reject_ctl_in_header_trailer: Type.Optional(
      Type.Union([Type.Literal('on'), Type.Literal('off')], {
        description: 'Rejects control characters in header or trailer values.',
      }),
    ),
    reject_duplicate_host_header: Type.Optional(
      Type.Union([Type.Literal('on'), Type.Literal('off')], {
        description: 'Rejects duplicate Host headers.',
      }),
    ),
    reject_header_trailer_folding: Type.Optional(
      Type.Union([Type.Literal('on'), Type.Literal('off')], {
        description: 'Rejects folded header or trailer lines.',
      }),
    ),
    reject_lowercase_method: Type.Optional(
      Type.Union([Type.Literal('on'), Type.Literal('off')], {
        description: 'Rejects methods containing lowercase characters.',
      }),
    ),
    reject_underscore_in_header_name: Type.Optional(
      Type.Union([Type.Literal('on'), Type.Literal('off')], {
        description: 'Rejects header names containing an underscore.',
      }),
    ),
    reject_underscore_in_trailer_name: Type.Optional(
      Type.Union([Type.Literal('on'), Type.Literal('off')], {
        description: 'Rejects trailer names containing an underscore.',
      }),
    ),
  },
  { ref: 'http_hardening', description: 'Defines a named HTTP hardening profile.' },
)

export type HttpHardening = Static<typeof HttpHardeningSchema>

export const HttpHardeningsSchema = Type.Array(HttpHardeningSchema, {
  ref: 'http_hardenings',
  description: 'List of HTTP hardening profiles',
})

export type HttpHardenings = Static<typeof HttpHardeningsSchema>

export const InfoSchema = Type.Object(
  {
    api: Type.Optional(
      Type.Object({
        build_date: Type.Optional(
          Type.String({ format: 'date-time', description: 'HAProxy Dataplane API build date' }),
        ),
        version: Type.Optional(
          Type.String({ description: 'HAProxy Dataplane API version string' }),
        ),
      }),
    ),
    system: Type.Optional(
      Type.Object({
        cpu_info: Type.Optional(
          Type.Object({
            model: Type.Optional(Type.String()),
            num_cpus: Type.Optional(Type.Integer({ description: 'Number of logical CPUs' })),
          }),
        ),
        hostname: Type.Optional(
          Type.String({ description: 'Hostname where the HAProxy is running' }),
        ),
        mem_info: Type.Optional(
          Type.Object({
            dataplaneapi_memory: Type.Optional(Type.Integer()),
            free_memory: Type.Optional(Type.Integer()),
            total_memory: Type.Optional(Type.Integer()),
          }),
        ),
        os_string: Type.Optional(Type.String({ description: 'OS string' })),
        time: Type.Optional(
          Type.Integer({ description: 'Current time in milliseconds since Epoch.' }),
        ),
        uptime: Type.Optional(
          Type.Union([Type.Integer({ description: 'System uptime' }), Type.Null()]),
        ),
      }),
    ),
  },
  {
    ref: 'info',
    description: 'General API, OS and hardware information',
    examples: [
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
  },
)

export type Info = Static<typeof InfoSchema>

export const LogForwardBaseSchema = Type.Object(
  {
    'assume-rfc6587-ntf': Type.Optional(Type.Boolean()),
    backlog: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    'dont-parse-log': Type.Optional(Type.Boolean()),
    host: Type.Optional(
      Type.Union(
        [
          Type.Literal('append'),
          Type.Literal('fill'),
          Type.Literal('keep'),
          Type.Literal('replace'),
        ],
        { description: 'How the host field is handled when forwarding logs' },
      ),
    ),
    maxconn: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    name: Type.String({ pattern: '^[A-Za-z0-9-_.:]+$' }),
    timeout_client: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 2147483647 }), Type.Null()]),
    ),
  },
  {
    ref: 'log_forward_base',
    additionalProperties: false,
    description: 'HAProxy log forward configuration',
  },
)

export type LogForwardBase = Static<typeof LogForwardBaseSchema>

export const LogForwardSchema = Type.Intersect(
  [
    LogForwardBaseSchema,
    Type.Object({
      binds: Type.Optional(Type.Record(Type.String(), BindSchema)),
      dgram_binds: Type.Optional(Type.Record(Type.String(), DgramBindSchema)),
      log_target_list: Type.Optional(LogTargetsSchema),
    }),
  ],
  { ref: 'log_forward', description: 'LogForward with all its children resources' },
)

export type LogForward = Static<typeof LogForwardSchema>

export const LogForwardsSchema = Type.Array(LogForwardSchema, {
  ref: 'log_forwards',
  description: 'HAProxy log forwards array',
})

export type LogForwards = Static<typeof LogForwardsSchema>

export const LogProfileStepSchema = Type.Object(
  {
    drop: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'If enabled, no log shall be emitted for the given step.',
      }),
    ),
    format: Type.Optional(
      Type.String({
        description: 'Override "log-format" or "error-log-format" strings depending on the step.',
      }),
    ),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    sd: Type.Optional(Type.String({ description: 'Override the "log-format-sd" string.' })),
    step: Type.Union(
      [
        Type.Literal('accept'),
        Type.Literal('any'),
        Type.Literal('close'),
        Type.Literal('connect'),
        Type.Literal('error'),
        Type.Literal('request'),
        Type.Literal('response'),
        Type.Literal('http-req'),
        Type.Literal('http-res'),
        Type.Literal('http-after-res'),
        Type.Literal('quic-init'),
        Type.Literal('tcp-req-conn'),
        Type.Literal('tcp-req-cont'),
        Type.Literal('tcp-req-sess'),
      ],
      { description: 'Logging step name.' },
    ),
  },
  { ref: 'log_profile_step', description: 'Defines what to log for a given step.' },
)

export type LogProfileStep = Static<typeof LogProfileStepSchema>

export const LogProfileStepsSchema = Type.Array(LogProfileStepSchema, {
  ref: 'log_profile_steps',
  description: 'List of steps where to override the logging.',
})

export type LogProfileSteps = Static<typeof LogProfileStepsSchema>

export const LogProfileSchema = Type.Object(
  {
    log_tag: Type.Optional(
      Type.String({ description: 'Override syslog log tag set by other "log-tag" directives.' }),
    ),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    name: Type.String({ minLength: 1, description: 'Name of the logging profile.' }),
    steps: Type.Optional(LogProfileStepsSchema),
  },
  { ref: 'log_profile', description: 'Defines a logging profile for one or more steps.' },
)

export type LogProfile = Static<typeof LogProfileSchema>

export const LogProfilesSchema = Type.Array(LogProfileSchema, {
  ref: 'log_profiles',
  description: 'List of Logging Profiles',
})

export type LogProfiles = Static<typeof LogProfilesSchema>

export const LoggersSectionBaseSchema = Type.Object(
  {
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    name: Type.String({ pattern: '^[A-Za-z0-9-_.:]+$' }),
  },
  {
    ref: 'loggers_section_base',
    additionalProperties: false,
    description:
      'A named group of log targets. It is referenced by name from the log\ntargets of other sections and from the do-log action.\n',
  },
)

export type LoggersSectionBase = Static<typeof LoggersSectionBaseSchema>

export const LoggersSectionSchema = Type.Intersect(
  [LoggersSectionBaseSchema, Type.Object({ log_target_list: Type.Optional(LogTargetsSchema) })],
  { ref: 'loggers_section', description: 'Loggers section with all its children resources' },
)

export type LoggersSection = Static<typeof LoggersSectionSchema>

export const LoggersSectionsSchema = Type.Array(LoggersSectionSchema, {
  ref: 'loggers_sections',
  description: 'HAProxy loggers sections array',
})

export type LoggersSections = Static<typeof LoggersSectionsSchema>

export const MailerEntrySchema = Type.Object(
  {
    address: Type.String({ pattern: '^\\S+$' }),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    name: Type.String({ pattern: '^[A-Za-z0-9-_${}"]+$' }),
    port: Type.Integer({ minimum: 1, maximum: 65535 }),
  },
  { ref: 'mailer_entry', description: 'Mailer entry of a Mailers section' },
)

export type MailerEntry = Static<typeof MailerEntrySchema>

export const MailerEntriesSchema = Type.Array(MailerEntrySchema, {
  ref: 'mailer_entries',
  description: 'HAProxy mailer entries',
})

export type MailerEntries = Static<typeof MailerEntriesSchema>

export const MailersSectionBaseSchema = Type.Object(
  {
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    name: Type.String({ pattern: '^[A-Za-z0-9-_]+$' }),
    timeout: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, description: 'Timeout to send an email in milliseconds' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'mailers_section_base',
    additionalProperties: false,
    description: 'A list of SMTP servers used by HAProxy to send emails.',
  },
)

export type MailersSectionBase = Static<typeof MailersSectionBaseSchema>

export const MailersSectionSchema = Type.Intersect(
  [
    MailersSectionBaseSchema,
    Type.Object({ mailer_entries: Type.Optional(Type.Record(Type.String(), MailerEntrySchema)) }),
  ],
  { ref: 'mailers_section', description: 'MailersSection with all its children resources' },
)

export type MailersSection = Static<typeof MailersSectionSchema>

export const MailersSectionsSchema = Type.Array(MailersSectionSchema, {
  ref: 'mailers_sections',
  description: 'HAProxy mailers_section array',
})

export type MailersSections = Static<typeof MailersSectionsSchema>

export const MapSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    file: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    size: Type.Optional(
      Type.Union([Type.Integer({ description: 'File size in bytes.' }), Type.Null()]),
    ),
    storage_name: Type.Optional(Type.String()),
  },
  { ref: 'map', description: 'Map File' },
)

export type Map = Static<typeof MapSchema>

export const MapEntrySchema = Type.Object(
  {
    id: Type.Optional(Type.String({ readOnly: true })),
    key: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
  },
  { ref: 'map_entry', description: 'One Map Entry' },
)

export type MapEntry = Static<typeof MapEntrySchema>

export const MapEntriesSchema = Type.Array(MapEntrySchema, {
  ref: 'map_entries',
  description: 'Entries of one runtime map',
})

export type MapEntries = Static<typeof MapEntriesSchema>

export const MapsSchema = Type.Array(MapSchema, {
  ref: 'maps',
  description: 'Array of runtime map files',
})

export type Maps = Static<typeof MapsSchema>

export const NameserverSchema = Type.Object(
  {
    address: Type.String({ pattern: '^[^\\s]+$' }),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    name: Type.String({ pattern: '^[A-Za-z0-9-_.:${}"]+$' }),
    port: Type.Optional(Type.Union([Type.Integer({ minimum: 1, maximum: 65535 }), Type.Null()])),
  },
  {
    ref: 'nameserver',
    description: 'Nameserver used in Runtime DNS configuration',
    examples: [{ address: '10.0.0.1', name: 'ns1', port: 53 }],
  },
)

export type Nameserver = Static<typeof NameserverSchema>

export const NameserversSchema = Type.Array(NameserverSchema, {
  ref: 'nameservers',
  description: 'Nameservers array',
})

export type Nameservers = Static<typeof NameserversSchema>

export const NativeStatStatsSchema = Type.Object(
  {
    act: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    addr: Type.Optional(Type.String()),
    agent_code: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    agent_desc: Type.Optional(Type.String()),
    agent_duration: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    agent_fall: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    agent_health: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    agent_rise: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    agent_status: Type.Optional(
      Type.Union([
        Type.Literal('UNK'),
        Type.Literal('INI'),
        Type.Literal('SOCKERR'),
        Type.Literal('L4OK'),
        Type.Literal('L4TOUT'),
        Type.Literal('L4CON'),
        Type.Literal('L7OK'),
        Type.Literal('L7STS'),
      ]),
    ),
    algo: Type.Optional(Type.String()),
    bck: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    bin: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    bout: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    check_code: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    check_desc: Type.Optional(Type.String()),
    check_duration: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    check_fall: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    check_health: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    check_rise: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    check_status: Type.Optional(
      Type.Union([
        Type.Literal('UNK'),
        Type.Literal('INI'),
        Type.Literal('SOCKERR'),
        Type.Literal('L4OK'),
        Type.Literal('L4TOUT'),
        Type.Literal('L4CON'),
        Type.Literal('L6OK'),
        Type.Literal('L6TOUT'),
        Type.Literal('L6RSP'),
        Type.Literal('L7OK'),
        Type.Literal('L7OKC'),
        Type.Literal('L7TOUT'),
        Type.Literal('L7RSP'),
        Type.Literal('L7STS'),
      ]),
    ),
    chkdown: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    chkfail: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    cli_abrt: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    comp_byp: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    comp_in: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    comp_out: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    comp_rsp: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    conn_rate: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    conn_rate_max: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    conn_tot: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    cookie: Type.Optional(Type.String()),
    ctime: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    dcon: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    downtime: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    dreq: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    dresp: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    dses: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    econ: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ereq: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    eresp: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    hanafail: Type.Optional(Type.String()),
    hrsp_1xx: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    hrsp_2xx: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    hrsp_3xx: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    hrsp_4xx: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    hrsp_5xx: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    hrsp_other: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    iid: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    intercepted: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    last_agt: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    last_chk: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastchg: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    lastsess: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    lbtot: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    mode: Type.Optional(
      Type.Union([
        Type.Literal('tcp'),
        Type.Literal('http'),
        Type.Literal('health'),
        Type.Literal('unknown'),
      ]),
    ),
    pid: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    qcur: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    qlimit: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    qmax: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    qtime: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    rate: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    rate_lim: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    rate_max: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    req_rate: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    req_rate_max: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    req_tot: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    rtime: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    scur: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    sid: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    slim: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    smax: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    srv_abrt: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    status: Type.Optional(
      Type.Union([
        Type.Literal('UP'),
        Type.Literal('DOWN'),
        Type.Literal('NOLB'),
        Type.Literal('MAINT'),
        Type.Literal('no check'),
      ]),
    ),
    stot: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    throttle: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    tracked: Type.Optional(Type.String()),
    ttime: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    weight: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    wredis: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    wretr: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  {
    ref: 'native_stat_stats',
    examples: [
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
  },
)

export type NativeStatStats = Static<typeof NativeStatStatsSchema>

export const NativeStatSchema = Type.Object(
  {
    backend_name: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    stats: Type.Optional(NativeStatStatsSchema),
    type: Type.Optional(
      Type.Union([Type.Literal('backend'), Type.Literal('server'), Type.Literal('frontend')]),
    ),
  },
  { ref: 'native_stat', description: 'Current stats for one object.' },
)

export type NativeStat = Static<typeof NativeStatSchema>

export const NativeStatsSchema = Type.Object(
  {
    error: Type.Optional(Type.String()),
    runtimeAPI: Type.Optional(Type.String()),
    stats: Type.Optional(Type.Array(NativeStatSchema)),
  },
  { ref: 'native_stats', description: 'HAProxy stats array' },
)

export type NativeStats = Static<typeof NativeStatsSchema>

export const PeerEntrySchema = Type.Object(
  {
    address: Type.String({ pattern: '^[^\\s]+$' }),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    name: Type.String({ pattern: '^[A-Za-z0-9-_.:${}"]+$' }),
    port: Type.Union([Type.Integer({ minimum: 1, maximum: 65535 }), Type.Null()]),
    shard: Type.Optional(Type.Integer()),
  },
  { ref: 'peer_entry', description: 'Peer Entry from peers table' },
)

export type PeerEntry = Static<typeof PeerEntrySchema>

export const PeerEntriesSchema = Type.Array(PeerEntrySchema, {
  ref: 'peer_entries',
  description: 'HAProxy peer entries array',
})

export type PeerEntries = Static<typeof PeerEntriesSchema>

export const PeerSectionBaseSchema = Type.Object(
  {
    default_bind: Type.Optional(DefaultBindSchema),
    default_server: Type.Optional(DefaultServerSchema),
    disabled: Type.Optional(Type.Boolean()),
    enabled: Type.Optional(Type.Boolean()),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    name: Type.String({ pattern: '^[A-Za-z0-9-_.:]+$' }),
    shards: Type.Optional(
      Type.Integer({
        description:
          'In some configurations, one would like to distribute the stick-table contents\nto some peers in place of sending all the stick-table contents to each peer\ndeclared in the "peers" section. In such cases, "shards" specifies the\nnumber of peer involved in this stick-table contents distribution.',
      }),
    ),
  },
  {
    ref: 'peer_section_base',
    additionalProperties: false,
    description: 'HAProxy peer_section configuration',
  },
)

export type PeerSectionBase = Static<typeof PeerSectionBaseSchema>

export const TableSchema = Type.Object(
  {
    expire: Type.Optional(
      Type.Union([Type.String({ pattern: '^\\d+(ms|s|m|h|d)?$' }), Type.Null()]),
    ),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    name: Type.String(),
    no_purge: Type.Optional(Type.Boolean()),
    recv_only: Type.Optional(Type.Boolean()),
    size: Type.Optional(Type.String({ pattern: '^\\d+(k|K|m|M|g|G)?$' })),
    store: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('ip'),
        Type.Literal('integer'),
        Type.Literal('string'),
        Type.Literal('binary'),
      ]),
    ),
    type_len: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    write_to: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'table' },
)

export type Table = Static<typeof TableSchema>

export const PeerSectionSchema = Type.Intersect(
  [
    PeerSectionBaseSchema,
    Type.Object({
      binds: Type.Optional(Type.Record(Type.String(), BindSchema)),
      log_target_list: Type.Optional(LogTargetsSchema),
      peer_entries: Type.Optional(Type.Record(Type.String(), PeerEntrySchema)),
      servers: Type.Optional(Type.Record(Type.String(), ServerSchema)),
      tables: Type.Optional(Type.Record(Type.String(), TableSchema)),
    }),
  ],
  { ref: 'peer_section', description: 'Peer Section with all its children resources' },
)

export type PeerSection = Static<typeof PeerSectionSchema>

export const PeerSectionsSchema = Type.Array(PeerSectionSchema, {
  ref: 'peer_sections',
  description: 'HAProxy peer_section array',
})

export type PeerSections = Static<typeof PeerSectionsSchema>

export const ProcessInfoItemSchema = Type.Object(
  {
    active_peers: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    busy_polling: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    bytes_out_rate: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    compress_bps_in: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    compress_bps_out: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    compress_bps_rate_lim: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    conn_rate: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    conn_rate_limit: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    connected_peers: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    cum_conns: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    cum_req: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    cum_ssl_conns: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    curr_conns: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    curr_ssl_conns: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    dropped_logs: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    failed_resolutions: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    hard_max_conn: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    idle_pct: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    jobs: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    listeners: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    max_conn: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    max_conn_rate: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    max_pipes: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    max_sess_rate: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    max_sock: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    max_ssl_conns: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    max_ssl_rate: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    max_zlib_mem_usage: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    mem_max_mb: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    nbthread: Type.Optional(
      Type.Union([Type.Integer({ description: 'Number of threads' }), Type.Null()]),
    ),
    node: Type.Optional(Type.String()),
    pid: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Process id of the replying worker process' }),
        Type.Null(),
      ]),
    ),
    pipes_free: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    pipes_used: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    pool_alloc_mb: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    pool_failed: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    pool_used_mb: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    process_num: Type.Optional(
      Type.Union([Type.Integer({ description: 'Process number' }), Type.Null()]),
    ),
    processes: Type.Optional(
      Type.Union([Type.Integer({ description: 'Number of spawned processes' }), Type.Null()]),
    ),
    release_date: Type.Optional(
      Type.String({ format: 'date', description: 'HAProxy version release date' }),
    ),
    run_queue: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    sess_rate: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    sess_rate_limit: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ssl_backend_key_rate: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ssl_backend_max_key_rate: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ssl_cache_lookups: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ssl_cache_misses: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ssl_frontend_key_rate: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ssl_frontend_max_key_rate: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ssl_frontend_session_reuse: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ssl_rate: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ssl_rate_limit: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    stopping: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    tasks: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    total_bytes_out: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ulimit_n: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    unstoppable: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    uptime: Type.Optional(
      Type.Union([Type.Integer({ description: 'HAProxy uptime in s' }), Type.Null()]),
    ),
    version: Type.Optional(Type.String({ description: 'HAProxy version string' })),
    zlib_mem_usage: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'process_info_item' },
)

export type ProcessInfoItem = Static<typeof ProcessInfoItemSchema>

export const ProcessInfoSchema = Type.Object(
  {
    error: Type.Optional(Type.String()),
    info: Type.Optional(ProcessInfoItemSchema),
    runtimeAPI: Type.Optional(Type.String()),
  },
  { ref: 'process_info', description: 'General HAProxy process information' },
)

export type ProcessInfo = Static<typeof ProcessInfoSchema>

export const ProfilingSchema = Type.Object(
  {
    memory: Type.Optional(
      Type.Union([Type.Literal('on'), Type.Literal('off')], {
        description:
          'Memory usage profiling mode ("set profiling memory {on|off}"). Reported as "off" when HAProxy was built without USE_MEMORY_PROFILING.',
      }),
    ),
    tasks: Type.Optional(
      Type.Union([Type.Literal('on'), Type.Literal('off'), Type.Literal('auto')], {
        description: 'Per-task CPU profiling mode ("set profiling tasks {on|auto|off}").',
      }),
    ),
    tasks_active: Type.Optional(
      Type.Boolean({
        description:
          'Whether per-task CPU profiling is currently collecting data. True for "on", and for "auto" once HAProxy has automatically enabled it.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'profiling',
    description: 'HAProxy runtime profiling state, as reported by "show profiling status".',
  },
)

export type Profiling = Static<typeof ProfilingSchema>

export const ReloadSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ pattern: '^\\d{4}-\\d{2}-\\d{2}-\\d+$' })),
    reload_timestamp: Type.Optional(Type.Integer()),
    response: Type.Optional(Type.String()),
    status: Type.Optional(
      Type.Union([Type.Literal('failed'), Type.Literal('in_progress'), Type.Literal('succeeded')]),
    ),
  },
  {
    ref: 'reload',
    description: 'HAProxy reload',
    examples: [{ id: '2019-01-03-44', status: 'in_progress' }],
  },
)

export type Reload = Static<typeof ReloadSchema>

export const ReloadsSchema = Type.Array(ReloadSchema, {
  ref: 'reloads',
  description: 'HAProxy reloads array',
})

export type Reloads = Static<typeof ReloadsSchema>

export const ResolverBaseSchema = Type.Object(
  {
    accepted_payload_size: Type.Optional(Type.Integer({ minimum: 512, maximum: 8192 })),
    hold_nx: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    hold_obsolete: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    hold_other: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    hold_refused: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    hold_timeout: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    hold_valid: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    name: Type.String({ pattern: '^[A-Za-z0-9-_.:]+$' }),
    'parse-resolv-conf': Type.Optional(Type.Boolean()),
    resolve_retries: Type.Optional(Type.Integer({ minimum: 1 })),
    timeout_resolve: Type.Optional(Type.Integer({ minimum: 0 })),
    timeout_retry: Type.Optional(Type.Integer({ minimum: 0 })),
  },
  { ref: 'resolver_base', description: 'Runtime DNS configuration' },
)

export type ResolverBase = Static<typeof ResolverBaseSchema>

export const ResolverSchema = Type.Intersect(
  [
    ResolverBaseSchema,
    Type.Object({ nameservers: Type.Optional(Type.Record(Type.String(), NameserverSchema)) }),
  ],
  { ref: 'resolver', description: 'Resolver with all its children resources' },
)

export type Resolver = Static<typeof ResolverSchema>

export const ResolversSchema = Type.Array(ResolverSchema, {
  ref: 'resolvers',
  description: 'HAProxy resolvers array',
})

export type Resolvers = Static<typeof ResolversSchema>

export const RingBaseSchema = Type.Object(
  {
    backing_file: Type.Optional(
      Type.String({ description: 'Optional file used to persist the ring buffer' }),
    ),
    description: Type.Optional(
      Type.String({ description: 'The description is an optional description string of the ring' }),
    ),
    format: Type.Optional(
      Type.Union(
        [
          Type.Literal('iso'),
          Type.Literal('local'),
          Type.Literal('raw'),
          Type.Literal('rfc3164'),
          Type.Literal('rfc5424'),
          Type.Literal('short'),
          Type.Literal('priority'),
          Type.Literal('timed'),
        ],
        { description: 'Format used to store events into the ring buffer' },
      ),
    ),
    maxlen: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'The maximum length of an event message stored into the ring',
        }),
        Type.Null(),
      ]),
    ),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    name: Type.String({ pattern: '^[A-Za-z0-9-_.:]+$' }),
    size: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, description: 'Optional size in bytes for the ring-buffer' }),
        Type.Null(),
      ]),
    ),
    timeout_connect: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    timeout_server: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
  },
  { ref: 'ring_base', additionalProperties: false, description: 'HAProxy ring configuration' },
)

export type RingBase = Static<typeof RingBaseSchema>

export const RingSchema = Type.Intersect(
  [
    RingBaseSchema,
    Type.Object({ servers: Type.Optional(Type.Record(Type.String(), ServerSchema)) }),
  ],
  { ref: 'ring', description: 'Ring with all its children resources' },
)

export type Ring = Static<typeof RingSchema>

export const RingsSchema = Type.Array(RingSchema, {
  ref: 'rings',
  description: 'HAProxy rings array',
})

export type Rings = Static<typeof RingsSchema>

export const RuntimeAddServerSchema = Type.Object(
  {
    address: Type.Optional(Type.String({ pattern: '^[^\\s]+$', readOnly: true })),
    'agent-addr': Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    'agent-check': Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    'agent-inter': Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    'agent-port': Type.Optional(
      Type.Union([Type.Integer({ minimum: 1, maximum: 65535 }), Type.Null()]),
    ),
    'agent-send': Type.Optional(Type.String()),
    allow_0rtt: Type.Optional(Type.Boolean()),
    alpn: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    backup: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    check: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    'check-send-proxy': Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    'check-sni': Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    'check-ssl': Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    check_alpn: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    check_proto: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    check_via_socks4: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    ciphers: Type.Optional(Type.String()),
    ciphersuites: Type.Optional(Type.String()),
    crl_file: Type.Optional(Type.String()),
    downinter: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    error_limit: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    fall: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    fastinter: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    force_sslv3: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    force_tlsv10: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    force_tlsv11: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    force_tlsv12: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    force_tlsv13: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    health_check_address: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    health_check_port: Type.Optional(
      Type.Union([Type.Integer({ minimum: 1, maximum: 65535 }), Type.Null()]),
    ),
    id: Type.Optional(Type.String({ readOnly: true })),
    inter: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    maintenance: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    maxconn: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    maxqueue: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    minconn: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    name: Type.Optional(Type.String({ readOnly: true })),
    no_sslv3: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    no_tlsv10: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    no_tlsv11: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    no_tlsv12: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    no_tlsv13: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    npn: Type.Optional(Type.String()),
    observe: Type.Optional(Type.Union([Type.Literal('layer4'), Type.Literal('layer7')])),
    'on-error': Type.Optional(
      Type.Union([
        Type.Literal('fastinter'),
        Type.Literal('fail-check'),
        Type.Literal('sudden-death'),
        Type.Literal('mark-down'),
      ]),
    ),
    'on-marked-down': Type.Optional(Type.Literal('shutdown-sessions')),
    'on-marked-up': Type.Optional(Type.Literal('shutdown-backup-sessions')),
    pool_low_conn: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    pool_max_conn: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    pool_purge_delay: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    port: Type.Optional(
      Type.Union([Type.Integer({ minimum: 1, maximum: 65535, readOnly: true }), Type.Null()]),
    ),
    proto: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    'proxy-v2-options': Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('authority'),
          Type.Literal('cert-cn'),
          Type.Literal('cert-key'),
          Type.Literal('cert-sig'),
          Type.Literal('crc32c'),
          Type.Literal('ssl'),
          Type.Literal('ssl-cipher'),
          Type.Literal('unique-id'),
        ]),
      ),
    ),
    rise: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    'send-proxy': Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    'send-proxy-v2': Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    send_proxy_v2_ssl: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    send_proxy_v2_ssl_cn: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    slowstart: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    sni: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    source: Type.Optional(Type.String()),
    ssl: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    ssl_cafile: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    ssl_certificate: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    ssl_max_ver: Type.Optional(
      Type.Union([
        Type.Literal('SSLv3'),
        Type.Literal('TLSv1.0'),
        Type.Literal('TLSv1.1'),
        Type.Literal('TLSv1.2'),
        Type.Literal('TLSv1.3'),
      ]),
    ),
    ssl_min_ver: Type.Optional(
      Type.Union([
        Type.Literal('SSLv3'),
        Type.Literal('TLSv1.0'),
        Type.Literal('TLSv1.1'),
        Type.Literal('TLSv1.2'),
        Type.Literal('TLSv1.3'),
      ]),
    ),
    ssl_reuse: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    tfo: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    tls_tickets: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    track: Type.Optional(Type.String()),
    verify: Type.Optional(Type.Union([Type.Literal('none'), Type.Literal('required')])),
    verifyhost: Type.Optional(Type.String()),
    weight: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ws: Type.Optional(Type.Union([Type.Literal('auto'), Type.Literal('h1'), Type.Literal('h2')])),
  },
  {
    ref: 'runtime_add_server',
    description: "Settable properties when adding a new server using HAProxy's runtime.",
  },
)

export type RuntimeAddServer = Static<typeof RuntimeAddServerSchema>

export const RuntimeServerSchema = Type.Object(
  {
    address: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    admin_state: Type.Optional(
      Type.Union([Type.Literal('ready'), Type.Literal('maint'), Type.Literal('drain')]),
    ),
    agent_addr: Type.Optional(Type.String({ readOnly: true })),
    agent_port: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 65535, readOnly: true }), Type.Null()]),
    ),
    agent_state: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    backend_forced_id: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    backend_id: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    backend_name: Type.Optional(Type.String({ readOnly: true })),
    check_addr: Type.Optional(Type.String({ readOnly: true })),
    check_health: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    check_port: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 65535, readOnly: true }), Type.Null()]),
    ),
    check_result: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    check_state: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    check_status: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    forced_id: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    fqdn: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.String({ readOnly: true })),
    iweight: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    last_time_change: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    name: Type.Optional(Type.String({ readOnly: true })),
    operational_state: Type.Optional(
      Type.Union([Type.Literal('up'), Type.Literal('down'), Type.Literal('stopping')]),
    ),
    port: Type.Optional(Type.Union([Type.Integer({ minimum: 1, maximum: 65535 }), Type.Null()])),
    srvrecord: Type.Optional(Type.String({ readOnly: true })),
    use_ssl: Type.Optional(Type.Boolean({ readOnly: true })),
    uweight: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    weight: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  {
    ref: 'runtime_server',
    description: 'Runtime transient server properties',
    examples: [
      {
        address: '127.0.0.5',
        admin_state: 'ready',
        operational_state: 'up',
        port: 80,
        server_id: 1,
        server_name: 'web_server',
      },
    ],
  },
)

export type RuntimeServer = Static<typeof RuntimeServerSchema>

export const RuntimeServersSchema = Type.Array(RuntimeServerSchema, {
  ref: 'runtime_servers',
  description: 'HAProxy runtime servers array',
})

export type RuntimeServers = Static<typeof RuntimeServersSchema>

export const ServerTemplatesSchema = Type.Array(ServerTemplateSchema, {
  ref: 'server_templates',
  description: 'HAProxy backend server templates array',
})

export type ServerTemplates = Static<typeof ServerTemplatesSchema>

export const ServersSchema = Type.Array(ServerSchema, {
  ref: 'servers',
  description: 'HAProxy backend servers array',
})

export type Servers = Static<typeof ServersSchema>

export const SiteSchema = Type.Object(
  {
    farms: Type.Optional(
      Type.Array(
        Type.Object({
          balance: Type.Optional(BalanceSchema),
          cond: Type.Optional(Type.Union([Type.Literal('if'), Type.Literal('unless')])),
          cond_test: Type.Optional(Type.String()),
          forwardfor: Type.Optional(ForwardforSchema),
          mode: Type.Optional(Type.Union([Type.Literal('http'), Type.Literal('tcp')])),
          name: Type.String({ pattern: '^[A-Za-z0-9-_.:]+$' }),
          servers: Type.Optional(Type.Array(ServerSchema)),
          use_as: Type.Union([Type.Literal('default'), Type.Literal('conditional')]),
        }),
      ),
    ),
    name: Type.String({ pattern: '^[A-Za-z0-9-_.:]+$' }),
    service: Type.Optional(
      Type.Object({
        http_connection_mode: Type.Optional(
          Type.Union([
            Type.Literal('http-tunnel'),
            Type.Literal('httpclose'),
            Type.Literal('forced-close'),
            Type.Literal('http-server-close'),
            Type.Literal('http-keep-alive'),
          ]),
        ),
        listeners: Type.Optional(Type.Array(BindSchema)),
        maxconn: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
        mode: Type.Optional(Type.Union([Type.Literal('http'), Type.Literal('tcp')])),
      }),
    ),
  },
  {
    ref: 'site',
    additionalProperties: false,
    description:
      'Site configuration. Sites are considered as one service and all farms connected to that service.\nFarms are connected to service using use-backend and default_backend directives. Sites let you\nconfigure simple HAProxy configurations, for more advanced options use /haproxy/configuration\nendpoints.\n',
    examples: [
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
  },
)

export type Site = Static<typeof SiteSchema>

export const SitesSchema = Type.Array(SiteSchema, {
  ref: 'sites',
  description:
    'Sites array. Sites are considered as one service and all farms connected to that service.\nFarms are connected to service using use-backend and default_backend directives. Sites let you\nconfigure simple HAProxy configurations, for more advanced options use /haproxy/configuration\nendpoints.\n',
})

export type Sites = Static<typeof SitesSchema>

export const SpoeAgentSchema = Type.Object(
  {
    async: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    'continue-on-error': Type.Optional(Type.Literal('enabled')),
    'dontlog-normal': Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    'engine-name': Type.Optional(Type.String()),
    'force-set-var': Type.Optional(Type.Literal('enabled')),
    groups: Type.Optional(Type.String()),
    hello_timeout: Type.Optional(Type.Integer()),
    idle_timeout: Type.Optional(Type.Integer()),
    log: Type.Optional(LogTargetsSchema),
    'max-frame-size': Type.Optional(Type.Integer()),
    'max-waiting-frames': Type.Optional(Type.Integer()),
    maxconnrate: Type.Optional(Type.Integer()),
    maxerrrate: Type.Optional(Type.Integer()),
    messages: Type.Optional(Type.String()),
    name: Type.String(),
    'option_set-on-error': Type.Optional(Type.String({ pattern: '^[A-Za-z0-9-_.]+$' })),
    'option_set-process-time': Type.Optional(Type.String({ pattern: '^[A-Za-z0-9-_.]+$' })),
    'option_set-total-time': Type.Optional(Type.String({ pattern: '^[A-Za-z0-9-_.]+$' })),
    'option_var-prefix': Type.Optional(Type.String({ pattern: '^[A-Za-z0-9-_.]+$' })),
    pipelining: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    processing_timeout: Type.Optional(Type.Integer()),
    'register-var-names': Type.Optional(Type.String()),
    'send-frag-payload': Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]),
    ),
    'use-backend': Type.Optional(Type.String()),
  },
  { ref: 'spoe_agent', description: 'SPOE agent configuration' },
)

export type SpoeAgent = Static<typeof SpoeAgentSchema>

export const SpoeAgentsSchema = Type.Array(SpoeAgentSchema, {
  ref: 'spoe_agents',
  description: 'SPOE Agents of one scope in SPOE file',
})

export type SpoeAgents = Static<typeof SpoeAgentsSchema>

export const SpoeFilesSchema = Type.Array(Type.String(), {
  ref: 'spoe_files',
  description: 'SPOE files',
})

export type SpoeFiles = Static<typeof SpoeFilesSchema>

export const SpoeGroupSchema = Type.Object(
  { messages: Type.Optional(Type.String()), name: Type.String() },
  { ref: 'spoe_group', description: 'SPOE group section configuration' },
)

export type SpoeGroup = Static<typeof SpoeGroupSchema>

export const SpoeGroupsSchema = Type.Array(SpoeGroupSchema, {
  ref: 'spoe_groups',
  description: 'SPOE Groups of one scope in SPOE file',
})

export type SpoeGroups = Static<typeof SpoeGroupsSchema>

export const SpoeMessageSchema = Type.Object(
  {
    acl: Type.Optional(AclsSchema),
    args: Type.Optional(Type.String()),
    event: Type.Optional(
      Type.Object({
        cond: Type.Optional(Type.Union([Type.Literal('if'), Type.Literal('unless')])),
        cond_test: Type.Optional(Type.String()),
        name: Type.Union([
          Type.Literal('on-backend-http-request'),
          Type.Literal('on-backend-tcp-request'),
          Type.Literal('on-client-session'),
          Type.Literal('on-frontend-http-request'),
          Type.Literal('on-frontend-tcp-request'),
          Type.Literal('on-http-response'),
          Type.Literal('on-server-session'),
          Type.Literal('on-tcp-response'),
        ]),
      }),
    ),
    name: Type.String(),
  },
  { ref: 'spoe_message', description: 'SPOE message section configuration' },
)

export type SpoeMessage = Static<typeof SpoeMessageSchema>

export const SpoeMessagesSchema = Type.Array(SpoeMessageSchema, {
  ref: 'spoe_messages',
  description: 'SPOE Messages of one scope in SPOE file',
})

export type SpoeMessages = Static<typeof SpoeMessagesSchema>

export const SpoeScopeSchema = Type.String({ ref: 'spoe_scope', description: 'SPOE scope name' })

export type SpoeScope = Static<typeof SpoeScopeSchema>

export const SpoeScopesSchema = Type.Array(SpoeScopeSchema, {
  ref: 'spoe_scopes',
  description: 'All SPOE Scopes',
})

export type SpoeScopes = Static<typeof SpoeScopesSchema>

export const SpoeTransactionSchema = Type.Object(
  {
    _version: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    status: Type.Optional(
      Type.Union([Type.Literal('failed'), Type.Literal('in_progress'), Type.Literal('success')]),
    ),
  },
  {
    ref: 'spoe_transaction',
    description: 'SPOE configuration transaction',
    examples: [{ _version: 2, id: '273e3385-2d0c-4fb1-aa27-93cbb31ff203', status: 'in_progress' }],
  },
)

export type SpoeTransaction = Static<typeof SpoeTransactionSchema>

export const SpoeTransactionsSchema = Type.Array(SpoeTransactionSchema, {
  ref: 'spoe_transactions',
  description: 'SPOE Configuration transactions array',
})

export type SpoeTransactions = Static<typeof SpoeTransactionsSchema>

export const SslCaFileSchema = Type.Object(
  {
    count: Type.Optional(Type.String()),
    file: Type.Optional(Type.String()),
    storage_name: Type.Optional(Type.String()),
  },
  {
    ref: 'ssl_ca_file',
    description: 'A file containing one or more SSL/TLS certificates and keys',
  },
)

export type SslCaFile = Static<typeof SslCaFileSchema>

export const SslCaFilesSchema = Type.Array(SslCaFileSchema, {
  ref: 'ssl_ca_files',
  description: 'Array of SSL CA files',
})

export type SslCaFiles = Static<typeof SslCaFilesSchema>

export const SslCertificateSchema = Type.Object(
  {
    algorithm: Type.Optional(Type.String({ readOnly: true })),
    authority_key_id: Type.Optional(Type.String({ readOnly: true })),
    chain_issuer: Type.Optional(Type.String({ readOnly: true })),
    chain_subject: Type.Optional(Type.String({ readOnly: true })),
    description: Type.Optional(Type.String({ readOnly: true })),
    domains: Type.Optional(Type.String({ readOnly: true })),
    file: Type.Optional(Type.String({ readOnly: true })),
    ip_addresses: Type.Optional(Type.String({ readOnly: true })),
    issuers: Type.Optional(Type.String({ readOnly: true })),
    not_after: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    not_before: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    serial: Type.Optional(Type.String()),
    sha1_finger_print: Type.Optional(Type.String({ readOnly: true })),
    sha256_finger_print: Type.Optional(Type.String({ readOnly: true })),
    size: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'File size in bytes.', readOnly: true }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(
      Type.String({ description: 'Only set when using the runtime API.', readOnly: true }),
    ),
    storage_name: Type.Optional(Type.String({ readOnly: true })),
    subject: Type.Optional(Type.String({ readOnly: true })),
    subject_alternative_names: Type.Optional(Type.String({ readOnly: true })),
    subject_key_id: Type.Optional(Type.String({ readOnly: true })),
  },
  {
    ref: 'ssl_certificate',
    description: 'A file containing one or more SSL/TLS certificates and keys',
  },
)

export type SslCertificate = Static<typeof SslCertificateSchema>

export const SslCertificateIdSchema = Type.Object(
  {
    certificate_id: Type.Optional(
      Type.Object({
        hash_algorithm: Type.Optional(Type.String()),
        issuer_key_hash: Type.Optional(Type.String()),
        issuer_name_hash: Type.Optional(Type.String()),
        serial_number: Type.Optional(Type.String()),
      }),
    ),
    certificate_id_key: Type.Optional(Type.String()),
    certificate_path: Type.Optional(Type.String()),
  },
  { ref: 'ssl_certificate_id', description: 'SSL Certificate ID' },
)

export type SslCertificateId = Static<typeof SslCertificateIdSchema>

export const SslCertificatesSchema = Type.Array(SslCertificateSchema, {
  ref: 'ssl_certificates',
  description: 'Array of ssl certificate files',
})

export type SslCertificates = Static<typeof SslCertificatesSchema>

export const SslCrlSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    file: Type.Optional(Type.String()),
    storage_name: Type.Optional(Type.String()),
  },
  { ref: 'ssl_crl', description: 'A file containing one or more SSL/TLS CRLs' },
)

export type SslCrl = Static<typeof SslCrlSchema>

export const SslCrlEntrySchema = Type.Object(
  {
    issuer: Type.Optional(Type.String()),
    last_update: Type.Optional(Type.String({ format: 'date' })),
    next_update: Type.Optional(Type.String({ format: 'date' })),
    revoked_certificates: Type.Optional(
      Type.Array(
        Type.Object({
          revocation_date: Type.Optional(Type.String({ format: 'date' })),
          serial_number: Type.Optional(Type.String()),
        }),
      ),
    ),
    signature_algorithm: Type.Optional(Type.String()),
    status: Type.Optional(Type.String()),
    storage_name: Type.Optional(Type.String()),
    version: Type.Optional(Type.String()),
  },
  { ref: 'ssl_crl_entry', description: 'A certificate revocation list entry.' },
)

export type SslCrlEntry = Static<typeof SslCrlEntrySchema>

export const SslCrlEntriesSchema = Type.Array(SslCrlEntrySchema, { ref: 'ssl_crl_entries' })

export type SslCrlEntries = Static<typeof SslCrlEntriesSchema>

export const SslCrlsSchema = Type.Array(SslCrlSchema, {
  ref: 'ssl_crls',
  description: 'Array of ssl crl files',
})

export type SslCrls = Static<typeof SslCrlsSchema>

export const SslCrtListSchema = Type.Object(
  { file: Type.Optional(Type.String()) },
  { ref: 'ssl_crt_list', description: 'SSL Crt List file' },
)

export type SslCrtList = Static<typeof SslCrtListSchema>

export const SslCrtListEntrySchema = Type.Object(
  {
    file: Type.Optional(Type.String()),
    line_number: Type.Optional(Type.Integer({ minimum: 0 })),
    sni_filter: Type.Optional(Type.Array(Type.String())),
    ssl_bind_config: Type.Optional(Type.String()),
  },
  { ref: 'ssl_crt_list_entry', description: 'SSL Crt List Entry' },
)

export type SslCrtListEntry = Static<typeof SslCrtListEntrySchema>

export const SslCrtListEntriesSchema = Type.Array(SslCrtListEntrySchema, {
  ref: 'ssl_crt_list_entries',
  description: 'Array of SSL Crt List Entry',
})

export type SslCrtListEntries = Static<typeof SslCrtListEntriesSchema>

export const SslCrtListFileSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    file: Type.Optional(Type.String()),
    size: Type.Optional(
      Type.Union([Type.Integer({ description: 'File size in bytes.' }), Type.Null()]),
    ),
    storage_name: Type.Optional(Type.String()),
  },
  {
    ref: 'ssl_crt_list_file',
    description: 'A file referencing one or more certificates with their configuration.',
  },
)

export type SslCrtListFile = Static<typeof SslCrtListFileSchema>

export const SslCrtListFilesSchema = Type.Array(SslCrtListFileSchema, {
  ref: 'ssl_crt_list_files',
  description: 'List of SSL certificate list files (crt-list)',
})

export type SslCrtListFiles = Static<typeof SslCrtListFilesSchema>

export const SslCrtListsSchema = Type.Array(SslCrtListSchema, {
  ref: 'ssl_crt_lists',
  description: 'Array of SSL Crt List',
})

export type SslCrtLists = Static<typeof SslCrtListsSchema>

export const SslOcspResponseSchema = Type.Object(
  {
    base64_response: Type.Optional(Type.String()),
    ocsp_response_status: Type.Optional(Type.String()),
    produced_at: Type.Optional(Type.String({ format: 'date' })),
    responder_id: Type.Optional(Type.Array(Type.String())),
    response_type: Type.Optional(Type.String()),
    responses: Type.Optional(
      Type.Object({
        cert_status: Type.Optional(Type.String()),
        certificate_id: Type.Optional(Type.Unknown()),
        next_update: Type.Optional(Type.String({ format: 'date' })),
        revocation_reason: Type.Optional(Type.String()),
        this_update: Type.Optional(Type.String({ format: 'date' })),
      }),
    ),
    version: Type.Optional(Type.String()),
  },
  { ref: 'ssl_ocsp_response', description: 'SSL OCSP Response' },
)

export type SslOcspResponse = Static<typeof SslOcspResponseSchema>

export const SslOcspUpdateSchema = Type.Object(
  {
    cert_id: Type.Optional(Type.String()),
    failures: Type.Optional(Type.Integer()),
    last_update: Type.Optional(Type.String()),
    last_update_status: Type.Optional(Type.Integer()),
    last_update_status_str: Type.Optional(Type.String()),
    next_update: Type.Optional(Type.String()),
    path: Type.Optional(Type.String()),
    successes: Type.Optional(Type.Integer()),
  },
  { ref: 'ssl_ocsp_update', description: 'SSL OCSP Update' },
)

export type SslOcspUpdate = Static<typeof SslOcspUpdateSchema>

export const SslProvidersSchema = Type.Object(
  { providers: Type.Optional(Type.Array(Type.String())) },
  { ref: 'ssl_providers', description: 'SSL Providers' },
)

export type SslProviders = Static<typeof SslProvidersSchema>

export const StickTableSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.Array(
        Type.Object({
          field: Type.Optional(
            Type.Union([
              Type.Literal('bytes_in_cnt'),
              Type.Literal('bytes_in_rate'),
              Type.Literal('bytes_out_cnt'),
              Type.Literal('bytes_out_rate'),
              Type.Literal('conn_cnt'),
              Type.Literal('conn_cur'),
              Type.Literal('conn_rate'),
              Type.Literal('glitch_cnt'),
              Type.Literal('glitch_rate'),
              Type.Literal('gpc'),
              Type.Literal('gpc_rate'),
              Type.Literal('gpc0'),
              Type.Literal('gpc0_rate'),
              Type.Literal('gpc1'),
              Type.Literal('gpc1_rate'),
              Type.Literal('gpt0'),
              Type.Literal('gpt'),
              Type.Literal('http_req_cnt'),
              Type.Literal('http_req_rate'),
              Type.Literal('http_err_cnt'),
              Type.Literal('http_err_rate'),
              Type.Literal('http_fail_cnt'),
              Type.Literal('http_fail_rate'),
              Type.Literal('server_id'),
              Type.Literal('sess_cnt'),
              Type.Literal('sess_rate'),
            ]),
          ),
          idx: Type.Optional(Type.Integer()),
          period: Type.Optional(Type.Integer()),
          type: Type.Optional(Type.Union([Type.Literal('rate'), Type.Literal('counter')])),
        }),
      ),
    ),
    name: Type.Optional(Type.String()),
    size: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    type: Type.Optional(
      Type.Union([
        Type.Literal('ip'),
        Type.Literal('ipv6'),
        Type.Literal('integer'),
        Type.Literal('string'),
        Type.Literal('binary'),
      ]),
    ),
    used: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'stick_table', description: 'Stick Table Information' },
)

export type StickTable = Static<typeof StickTableSchema>

export const StickTableEntrySchema = Type.Object(
  {
    bytes_in_cnt: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    bytes_in_rate: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    bytes_out_cnt: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    bytes_out_rate: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    conn_cnt: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    conn_cur: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    conn_rate: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    exp: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    glitch_cnt: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    glitch_rate: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    gpc: Type.Optional(
      Type.Object({
        idx: Type.Optional(Type.Integer()),
        value: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
      }),
    ),
    gpc_rate: Type.Optional(
      Type.Object({
        idx: Type.Optional(Type.Integer()),
        value: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
      }),
    ),
    gpc0: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    gpc0_rate: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    gpc1: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    gpc1_rate: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    gpt: Type.Optional(
      Type.Object({
        idx: Type.Optional(Type.Integer()),
        value: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
      }),
    ),
    gpt0: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    http_err_cnt: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    http_err_rate: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    http_fail_cnt: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    http_fail_rate: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    http_req_cnt: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    http_req_rate: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    id: Type.Optional(Type.String()),
    key: Type.Optional(Type.String()),
    server_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    sess_cnt: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    sess_rate: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    use: Type.Optional(Type.Boolean()),
  },
  { ref: 'stick_table_entry', description: 'One entry in stick table' },
)

export type StickTableEntry = Static<typeof StickTableEntrySchema>

export const StickTableEntriesSchema = Type.Array(StickTableEntrySchema, {
  ref: 'stick_table_entries',
  description: 'Entries of one runtime stick table',
})

export type StickTableEntries = Static<typeof StickTableEntriesSchema>

export const StickTablesSchema = Type.Array(StickTableSchema, {
  ref: 'stick_tables',
  description: 'Array of runtime stick tables',
})

export type StickTables = Static<typeof StickTablesSchema>

export const TablesSchema = Type.Array(TableSchema, {
  ref: 'tables',
  description: 'HAProxy table array',
})

export type Tables = Static<typeof TablesSchema>

export const TraceEntrySchema = Type.Object(
  {
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    trace: Type.String({ minLength: 1, description: 'Trace parameters' }),
  },
  { ref: 'trace_entry', description: 'Configure a trace event' },
)

export type TraceEntry = Static<typeof TraceEntrySchema>

export const TraceEntriesSchema = Type.Array(TraceEntrySchema, {
  ref: 'trace_entries',
  description: 'list of entries in a traces section',
})

export type TraceEntries = Static<typeof TraceEntriesSchema>

export const TracesSchema = Type.Object(
  {
    entries: Type.Optional(TraceEntriesSchema),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
  },
  { ref: 'traces', additionalProperties: false, description: 'Trace events configuration' },
)

export type Traces = Static<typeof TracesSchema>

export const TransactionSchema = Type.Object(
  {
    _version: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.String({ pattern: '^[^\\s]+$' })),
    status: Type.Optional(
      Type.Union([
        Type.Literal('failed'),
        Type.Literal('outdated'),
        Type.Literal('in_progress'),
        Type.Literal('success'),
      ]),
    ),
  },
  {
    ref: 'transaction',
    description: 'HAProxy configuration transaction',
    examples: [{ _version: 2, id: '273e3385-2d0c-4fb1-aa27-93cbb31ff203', status: 'in_progress' }],
  },
)

export type Transaction = Static<typeof TransactionSchema>

export const TransactionsSchema = Type.Array(TransactionSchema, {
  ref: 'transactions',
  description: 'Configuration transactions array',
})

export type Transactions = Static<typeof TransactionsSchema>

export const UserSchema = Type.Object(
  {
    groups: Type.Optional(Type.String()),
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    password: Type.String(),
    secure_password: Type.Boolean(),
    username: Type.String({ pattern: '^[A-Za-z0-9-_.:${}"]+$' }),
  },
  { ref: 'user', description: 'HAProxy userlist user' },
)

export type User = Static<typeof UserSchema>

export const UserlistBaseSchema = Type.Object(
  {
    metadata: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    name: Type.String({ pattern: '^[A-Za-z0-9-_.:]+$' }),
  },
  { ref: 'userlist_base', description: 'HAProxy configuration of access control' },
)

export type UserlistBase = Static<typeof UserlistBaseSchema>

export const UserlistSchema = Type.Intersect(
  [
    UserlistBaseSchema,
    Type.Object({
      groups: Type.Optional(Type.Record(Type.String(), GroupSchema)),
      users: Type.Optional(Type.Record(Type.String(), UserSchema)),
    }),
  ],
  { ref: 'userlist', description: 'Userlist with all its children resources' },
)

export type Userlist = Static<typeof UserlistSchema>

export const UserlistsSchema = Type.Array(UserlistSchema, {
  ref: 'userlists',
  description: 'HAProxy userlists array',
})

export type Userlists = Static<typeof UserlistsSchema>

export const UsersSchema = Type.Array(UserSchema, {
  ref: 'users',
  description: 'HAProxy userlist users array',
})

export type Users = Static<typeof UsersSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const AlreadyExistsResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
  description: 'The specified resource already exists',
  headers: {
    'Configuration-Version': {
      description: 'Configuration file version',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const BadRequestResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
  description: 'Bad request',
  headers: {
    'Configuration-Version': {
      description: 'Configuration file version',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const DefaultErrorResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
  description: 'General Error',
  headers: {
    'Configuration-Version': {
      description: 'Configuration file version',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const NotAcceptableResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
  description: 'The specified resource cannot be handled',
  headers: {
    'Configuration-Version': {
      description: 'Configuration file version',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const NotFoundResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
  description: 'The specified resource was not found',
  headers: {
    'Configuration-Version': {
      description: 'Configuration file version',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const TooManyRequestsResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
  description: 'Too many open transactions',
  headers: {
    'Configuration-Version': {
      description: 'Configuration file version',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
