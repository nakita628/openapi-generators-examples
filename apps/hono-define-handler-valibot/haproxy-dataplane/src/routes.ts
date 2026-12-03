import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AclSchema = v.pipe(
  v.strictObject({
    acl_name: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
    criterion: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
    metadata: v.optional(v.record(v.string(), v.object({}))),
    value: v.optional(v.string()),
  }),
  v.description(
    'The use of Access Control Lists (ACL) provides a flexible solution to perform\ncontent switching and generally to take decisions based on content extracted\nfrom the request, the response or any environmental status.\n',
  ),
)

export type Acl = v.InferOutput<typeof AclSchema>

export const AclFileSchema = v.pipe(
  v.partial(v.object({ description: v.string(), id: v.string(), storage_name: v.string() })),
  v.description('ACL File'),
)

export type AclFile = v.InferOutput<typeof AclFileSchema>

export const AclFileEntrySchema = v.pipe(
  v.partial(
    v.object({ id: v.pipe(v.string(), v.metadata({ readOnly: true })), value: v.string() }),
  ),
  v.description('One ACL File Entry'),
)

export type AclFileEntry = v.InferOutput<typeof AclFileEntrySchema>

export const AclFilesSchema = v.pipe(
  v.array(AclFileSchema),
  v.description('Array of runtime acl files'),
)

export type AclFiles = v.InferOutput<typeof AclFilesSchema>

export const AclFilesEntriesSchema = v.pipe(
  v.array(AclFileEntrySchema),
  v.description('Array of entries of one runtime acl file'),
)

export type AclFilesEntries = v.InferOutput<typeof AclFilesEntriesSchema>

export const AclsSchema = v.pipe(
  v.array(AclSchema),
  v.description('HAProxy ACL lines array (corresponds to acl directives)'),
)

export type Acls = v.InferOutput<typeof AclsSchema>

export const AcmeCertificateStatusSchema = v.pipe(
  v.partial(
    v.object({
      acme_section: v.pipe(
        v.string(),
        v.description('ACME section which generated the certificate.'),
      ),
      certificate: v.pipe(v.string(), v.description('Certificate name')),
      expiries_in: v.pipe(v.string(), v.description('Duration until certificate expiry.')),
      expiry_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Certificate expiration date.'),
      ),
      renewal_in: v.pipe(v.string(), v.description('Duration until the next planned renewal.')),
      scheduled_renewal: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Planned date for certificate renewal.'),
      ),
      state: v.pipe(
        v.string(),
        v.description('State of the ACME task, either "Running" or "Scheduled".'),
      ),
    }),
  ),
  v.description('Status of a single ACME certificate from runtime.'),
)

export type AcmeCertificateStatus = v.InferOutput<typeof AcmeCertificateStatusSchema>

export const AcmeProviderSchema = v.pipe(
  v.strictObject({
    account_key: v.optional(
      v.pipe(v.string(), v.description('Path where the the ACME account key is stored')),
    ),
    acme_provider: v.optional(
      v.pipe(v.string(), v.description('DNS provider for the dns-01 challenge')),
    ),
    acme_vars: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description('List of variables passed to the dns-01 provider (typically API keys)'),
      ),
    ),
    bits: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'Number of bits used when generating an RSA certificate. Ignored when keytype is ECDSA (curves is used instead).',
        ),
      ),
    ),
    challenge: v.optional(
      v.pipe(
        v.picklist(['http-01', 'dns-01', 'dns-persist-01']),
        v.description('ACME challenge type.'),
      ),
    ),
    challenge_ready: v.optional(
      v.pipe(
        v.pipe(
          v.array(v.picklist(['cli', 'dns', 'none'])),
          v.minLength(1),
          v.maxLength(2),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'How to wait for the DNS propagation: either wait for a CLI event on\nthe runtime socket (useful with dataplaneapi), or let HAProxy query\nthe DNS TXT record by itself using the default resolvers, or both,\nor none at all.\n',
        ),
      ),
    ),
    contact: v.optional(v.pipe(v.string(), v.description('Contact email for the ACME account'))),
    curves: v.optional(v.pipe(v.string(), v.description('Curves used with the ECDSA key type'))),
    directory: v.pipe(
      v.pipe(v.string(), v.regex(/^https:\/\/[^\s]+$/)),
      v.description(
        "URL to the ACME provider's directory. For example:\nhttps://acme-staging-v02.api.letsencrypt.org/directory\n",
      ),
    ),
    dns_delay: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Delay before the first DNS resolution attempt and between retries.'),
      ),
    ),
    dns_timeout: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          "Timeout before DNS propagation check fails when using 'dns' in 'challenge_ready'.",
        ),
      ),
    ),
    eab_key_id: v.optional(
      v.pipe(v.string(), v.description('Path where the EAB key id is stored')),
    ),
    eab_mac_alg: v.optional(
      v.pipe(
        v.picklist(['HS256', 'HS384', 'HS512']),
        v.description('MAC algorithm used for EAB signing'),
      ),
    ),
    eab_mac_key: v.optional(
      v.pipe(v.string(), v.description('Path where the EAB MAC key is stored')),
    ),
    keytype: v.optional(
      v.pipe(v.picklist(['RSA', 'ECDSA']), v.description('Type of key to generate')),
    ),
    map: v.optional(
      v.pipe(
        v.string(),
        v.description('The map which will be used to store the ACME token (key) and thumbprint'),
      ),
    ),
    metadata: v.optional(v.record(v.string(), v.object({}))),
    name: v.pipe(v.string(), v.description("ACME provider's name")),
    profile: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Request a specific certificate profile from the CA by including a 'profile'\nfield in the newOrder request (draft-ietf-acme-profiles). Profile names\nare CA-specific short identifiers (e.g. 'classic', 'shortlived').\n",
        ),
      ),
    ),
    reuse_key: v.optional(
      v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('Try to reuse the private key instead of generating a new one.'),
      ),
    ),
  }),
  v.description('Define an ACME provider to generate certificates automatically'),
)

export type AcmeProvider = v.InferOutput<typeof AcmeProviderSchema>

export const AcmeProvidersSchema = v.pipe(
  v.array(AcmeProviderSchema),
  v.description('List of ACME sections.'),
)

export type AcmeProviders = v.InferOutput<typeof AcmeProvidersSchema>

export const AcmeStatusSchema = v.pipe(
  v.array(AcmeCertificateStatusSchema),
  v.description('Status of all the ACME certificates from runtime.'),
)

export type AcmeStatus = v.InferOutput<typeof AcmeStatusSchema>

export const AwsFiltersSchema = v.object({
  key: v.pipe(
    v.string(),
    v.description(
      'Key to use as filter, using the format specified at https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-instances.html#options',
    ),
  ),
  value: v.pipe(v.string(), v.description('Value of the filter to use')),
})

export type AwsFilters = v.InferOutput<typeof AwsFiltersSchema>

export const AwsRegionSchema = v.pipe(
  v.object({
    access_key_id: v.optional(v.pipe(v.string(), v.description('AWS Access Key ID.'))),
    allowlist: v.optional(
      v.pipe(
        v.array(AwsFiltersSchema),
        v.description('Specify the AWS filters used to filter the EC2 instances to add'),
      ),
    ),
    denylist: v.optional(
      v.pipe(
        v.array(AwsFiltersSchema),
        v.description('Specify the AWS filters used to filter the EC2 instances to ignore'),
      ),
    ),
    description: v.optional(v.string()),
    enabled: v.boolean(),
    id: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        v.description('Auto generated ID.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    ipv4_address: v.pipe(
      v.picklist(['private', 'public']),
      v.description(
        'Select which IPv4 address the Service Discovery has to use for the backend server entry',
      ),
    ),
    name: v.string(),
    region: v.string(),
    retry_timeout: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('Duration in seconds in-between data pulling requests to the AWS region'),
    ),
    secret_access_key: v.optional(v.pipe(v.string(), v.description('AWS Secret Access Key.'))),
    server_slots_base: v.optional(v.pipe(v.number(), v.integer()), 10),
    server_slots_growth_increment: v.optional(v.pipe(v.number(), v.integer())),
    server_slots_growth_type: v.optional(v.picklist(['linear', 'exponential']), 'exponential'),
  }),
  v.description('AWS region configuration'),
  v.metadata({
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
  }),
)

export type AwsRegion = v.InferOutput<typeof AwsRegionSchema>

export const AwsRegionsSchema = v.pipe(v.array(AwsRegionSchema), v.description('AWS regions array'))

export type AwsRegions = v.InferOutput<typeof AwsRegionsSchema>

export const BalanceSchema = v.object({
  algorithm: v.picklist([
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
  hash_expression: v.optional(v.string()),
  hdr_name: v.optional(v.string()),
  hdr_use_domain_only: v.optional(v.boolean()),
  random_draws: v.optional(v.pipe(v.number(), v.integer())),
  rdp_cookie_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
  uri_depth: v.optional(v.pipe(v.number(), v.integer())),
  uri_len: v.optional(v.pipe(v.number(), v.integer())),
  uri_path_only: v.optional(v.boolean()),
  uri_whole: v.optional(v.boolean()),
  url_param: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
  url_param_check_post: v.optional(v.pipe(v.number(), v.integer())),
  url_param_max_wait: v.optional(v.pipe(v.number(), v.integer())),
})

export type Balance = v.InferOutput<typeof BalanceSchema>

export const CompressionSchema = v.partial(
  v.object({
    'algo-req': v.picklist(['identity', 'gzip', 'deflate', 'raw-deflate']),
    algorithms: v.array(v.picklist(['identity', 'gzip', 'deflate', 'raw-deflate'])),
    'algos-res': v.array(v.picklist(['identity', 'gzip', 'deflate', 'raw-deflate'])),
    direction: v.picklist(['request', 'response', 'both']),
    minsize_req: v.pipe(v.number(), v.integer()),
    minsize_res: v.pipe(v.number(), v.integer()),
    offload: v.boolean(),
    types: v.array(v.string()),
    'types-req': v.array(v.string()),
    'types-res': v.array(v.string()),
  }),
)

export type Compression = v.InferOutput<typeof CompressionSchema>

export const CookieSchema = v.object({
  attr: v.optional(
    v.array(v.partial(v.object({ value: v.pipe(v.string(), v.regex(/^[^\s]+$/)) }))),
  ),
  domain: v.optional(
    v.array(v.partial(v.object({ value: v.pipe(v.string(), v.regex(/^[^\s]+$/)) }))),
  ),
  dynamic: v.optional(v.boolean()),
  httponly: v.optional(v.boolean()),
  indirect: v.optional(v.boolean()),
  maxidle: v.optional(v.pipe(v.number(), v.integer())),
  maxlife: v.optional(v.pipe(v.number(), v.integer())),
  name: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
  nocache: v.optional(v.boolean()),
  postonly: v.optional(v.boolean()),
  preserve: v.optional(v.boolean()),
  secure: v.optional(v.boolean()),
  type: v.optional(v.picklist(['rewrite', 'insert', 'prefix'])),
})

export type Cookie = v.InferOutput<typeof CookieSchema>

export const ServerParamsSchema = v.partial(
  v.object({
    'agent-addr': v.pipe(v.string(), v.regex(/^[^\s]+$/)),
    'agent-check': v.picklist(['enabled', 'disabled']),
    'agent-inter': v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
    'agent-port': v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
    'agent-send': v.string(),
    allow_0rtt: v.boolean(),
    alpn: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
    backup: v.picklist(['enabled', 'disabled']),
    cc: v.string(),
    check: v.picklist(['enabled', 'disabled']),
    'check-pool-conn-name': v.pipe(v.string(), v.regex(/^[^\s]+$/)),
    'check-reuse-pool': v.picklist(['enabled', 'disabled']),
    'check-send-proxy': v.picklist(['enabled', 'disabled']),
    'check-sni': v.pipe(v.string(), v.regex(/^[^\s]+$/)),
    'check-ssl': v.picklist(['enabled', 'disabled']),
    check_alpn: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
    check_proto: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
    check_sni_auto: v.picklist(['enabled', 'disabled']),
    check_via_socks4: v.picklist(['enabled', 'disabled']),
    ciphers: v.string(),
    ciphersuites: v.string(),
    client_sigalgs: v.string(),
    cookie: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
    crl_file: v.string(),
    curves: v.string(),
    downinter: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
    error_limit: v.pipe(v.number(), v.integer()),
    fall: v.nullable(v.pipe(v.number(), v.integer())),
    fastinter: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
    force_sslv3: v.pipe(
      v.picklist(['enabled', 'disabled']),
      v.description(
        'This field is deprecated in favor of sslv3, and will be removed in a future release',
      ),
    ),
    force_tlsv10: v.pipe(
      v.picklist(['enabled', 'disabled']),
      v.description(
        'This field is deprecated in favor of tlsv10, and will be removed in a future release',
      ),
    ),
    force_tlsv11: v.pipe(
      v.picklist(['enabled', 'disabled']),
      v.description(
        'This field is deprecated in favor of tlsv11, and will be removed in a future release',
      ),
    ),
    force_tlsv12: v.pipe(
      v.picklist(['enabled', 'disabled']),
      v.description(
        'This field is deprecated in favor of tlsv12, and will be removed in a future release',
      ),
    ),
    force_tlsv13: v.pipe(
      v.picklist(['enabled', 'disabled']),
      v.description(
        'This field is deprecated in favor of tlsv13, and will be removed in a future release',
      ),
    ),
    guid: v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/)),
    hash_key: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
    health_check_address: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
    health_check_port: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
    ),
    http_hardening: v.pipe(
      v.pipe(v.string(), v.regex(/^[^\s]+$/)),
      v.description(
        'Name of the http-hardening profile applied to traffic exchanged with this server,\nor "auto" to use no explicit profile.\n',
      ),
    ),
    idle_ping: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
    'init-addr': v.nullable(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    'init-state': v.picklist(['fully-up', 'up', 'down', 'fully-down']),
    inter: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
    ktls: v.picklist(['on', 'off']),
    'log-bufsize': v.nullable(v.pipe(v.number(), v.integer())),
    log_proto: v.picklist(['legacy', 'octet-count']),
    maintenance: v.picklist(['enabled', 'disabled']),
    max_reuse: v.nullable(v.pipe(v.number(), v.integer())),
    maxconn: v.nullable(v.pipe(v.number(), v.integer())),
    maxqueue: v.nullable(v.pipe(v.number(), v.integer())),
    minconn: v.nullable(v.pipe(v.number(), v.integer())),
    namespace: v.string(),
    no_sslv3: v.pipe(
      v.picklist(['enabled', 'disabled']),
      v.description(
        'This field is deprecated in favor of sslv3, and will be removed in a future release',
      ),
    ),
    no_tlsv10: v.pipe(
      v.picklist(['enabled', 'disabled']),
      v.description(
        'This field is deprecated in favor of tlsv10, and will be removed in a future release',
      ),
    ),
    no_tlsv11: v.pipe(
      v.picklist(['enabled', 'disabled']),
      v.description(
        'This field is deprecated in favor of tlsv11, and will be removed in a future release',
      ),
    ),
    no_tlsv12: v.pipe(
      v.picklist(['enabled', 'disabled']),
      v.description(
        'This field is deprecated in favor of tlsv12, and will be removed in a future release',
      ),
    ),
    no_tlsv13: v.pipe(
      v.picklist(['enabled', 'disabled']),
      v.description(
        'This field is deprecated in favor of force_tlsv13, and will be removed in a future release',
      ),
    ),
    no_verifyhost: v.picklist(['enabled', 'disabled']),
    npn: v.string(),
    observe: v.picklist(['layer4', 'layer7']),
    'on-error': v.picklist(['fastinter', 'fail-check', 'sudden-death', 'mark-down']),
    'on-marked-down': v.literal('shutdown-sessions'),
    'on-marked-up': v.literal('shutdown-backup-sessions'),
    pha: v.pipe(
      v.picklist(['enabled', 'disabled']),
      v.description(
        'TLS post-handshake authentication toward the backend. Omitted means unspecified;\nenabled emits "pha", disabled emits "no-pha".\n',
      ),
    ),
    pool_conn_name: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
    pool_low_conn: v.nullable(v.pipe(v.number(), v.integer())),
    pool_max_conn: v.nullable(v.pipe(v.number(), v.integer())),
    pool_purge_delay: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
    proto: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
    'proxy-v2-options': v.array(
      v.picklist([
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
    'quic-cc-algo': v.picklist(['cubic', 'newreno', 'bbr', 'nocc']),
    quic_cc_algo_max_window: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(4194304)),
    ),
    redir: v.string(),
    renegotiate: v.pipe(
      v.picklist(['enabled', 'disabled']),
      v.description('Toggles the secure renegotiation mechanism for an SSL backend.'),
    ),
    'resolve-net': v.pipe(v.string(), v.regex(/^([A-Za-z0-9.:\/]+)(,[A-Za-z0-9.:\/]+)*$/)),
    'resolve-prefer': v.picklist(['ipv4', 'ipv6']),
    resolve_opts: v.pipe(
      v.string(),
      v.regex(
        /^(allow-dup-ip|ignore-weight|prevent-dup-ip)(,(allow-dup-ip|ignore-weight|prevent-dup-ip))*$/,
      ),
    ),
    resolvers: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
    rise: v.nullable(v.pipe(v.number(), v.integer())),
    'send-proxy': v.picklist(['enabled', 'disabled']),
    'send-proxy-v2': v.picklist(['enabled', 'disabled']),
    send_proxy_v2_ssl: v.picklist(['enabled', 'disabled']),
    send_proxy_v2_ssl_cn: v.picklist(['enabled', 'disabled']),
    'set-proxy-v2-tlv-fmt': v.object({ id: v.string(), value: v.string() }),
    shard: v.pipe(v.number(), v.integer()),
    sigalgs: v.string(),
    slowstart: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
    sni: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
    sni_auto: v.picklist(['enabled', 'disabled']),
    socks4: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
    source: v.string(),
    ssl: v.picklist(['enabled', 'disabled']),
    ssl_cafile: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
    ssl_certificate: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
    ssl_max_ver: v.picklist(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3']),
    ssl_min_ver: v.picklist(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3']),
    ssl_reuse: v.picklist(['enabled', 'disabled']),
    sslv3: v.picklist(['enabled', 'disabled']),
    stick: v.picklist(['enabled', 'disabled']),
    'strict-maxconn': v.boolean(),
    tcp_md5sig: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
    tcp_ut: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
    tfo: v.picklist(['enabled', 'disabled']),
    tls_tickets: v.picklist(['enabled', 'disabled']),
    tlsv10: v.picklist(['enabled', 'disabled']),
    tlsv11: v.picklist(['enabled', 'disabled']),
    tlsv12: v.picklist(['enabled', 'disabled']),
    tlsv13: v.picklist(['enabled', 'disabled']),
    track: v.string(),
    verify: v.picklist(['none', 'required']),
    verifyhost: v.string(),
    weight: v.nullable(v.pipe(v.number(), v.integer())),
    ws: v.picklist(['auto', 'h1', 'h2']),
  }),
)

export type ServerParams = v.InferOutput<typeof ServerParamsSchema>

export const DefaultServerSchema = ServerParamsSchema

export type DefaultServer = v.InferOutput<typeof DefaultServerSchema>

export const EmailAlertSchema = v.pipe(
  v.object({
    from: v.pipe(v.string(), v.regex(/^\S+@\S+$/)),
    level: v.optional(
      v.picklist(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug']),
    ),
    mailers: v.string(),
    metadata: v.optional(v.record(v.string(), v.object({}))),
    myhostname: v.optional(v.string()),
    to: v.pipe(v.string(), v.regex(/^\S+@\S+$/)),
  }),
  v.description('Send emails for important log messages.'),
)

export type EmailAlert = v.InferOutput<typeof EmailAlertSchema>

export const ErrorfileSchema = v.partial(
  v.object({
    code: v.union([
      v.literal(200),
      v.literal(400),
      v.literal(401),
      v.literal(403),
      v.literal(404),
      v.literal(405),
      v.literal(407),
      v.literal(408),
      v.literal(410),
      v.literal(413),
      v.literal(425),
      v.literal(429),
      v.literal(500),
      v.literal(501),
      v.literal(502),
      v.literal(503),
      v.literal(504),
    ]),
    file: v.string(),
  }),
)

export type Errorfile = v.InferOutput<typeof ErrorfileSchema>

export const ErrorfilesSchema = v.partial(
  v.object({
    codes: v.array(
      v.union([
        v.literal(200),
        v.literal(400),
        v.literal(401),
        v.literal(403),
        v.literal(404),
        v.literal(405),
        v.literal(407),
        v.literal(408),
        v.literal(410),
        v.literal(413),
        v.literal(425),
        v.literal(429),
        v.literal(500),
        v.literal(501),
        v.literal(502),
        v.literal(503),
        v.literal(504),
      ]),
    ),
    metadata: v.record(v.string(), v.object({})),
    name: v.string(),
  }),
)

export type Errorfiles = v.InferOutput<typeof ErrorfilesSchema>

export const ErrorlocSchema = v.object({
  code: v.union([
    v.literal(200),
    v.literal(400),
    v.literal(401),
    v.literal(403),
    v.literal(404),
    v.literal(405),
    v.literal(407),
    v.literal(408),
    v.literal(410),
    v.literal(413),
    v.literal(425),
    v.literal(429),
    v.literal(500),
    v.literal(501),
    v.literal(502),
    v.literal(503),
    v.literal(504),
  ]),
  metadata: v.optional(v.record(v.string(), v.object({}))),
  url: v.string(),
})

export type Errorloc = v.InferOutput<typeof ErrorlocSchema>

export const ForwardedSchema = v.pipe(
  v.object({
    by: v.optional(
      v.pipe(v.boolean(), v.description('Adds the by parameter using the local address.')),
    ),
    by_expr: v.optional(
      v.pipe(
        v.string(),
        v.description('Adds the by parameter using the specified log-format expression.'),
      ),
    ),
    by_port: v.optional(
      v.pipe(v.boolean(), v.description('Adds the by parameter port using the local port.')),
    ),
    by_port_expr: v.optional(
      v.pipe(
        v.string(),
        v.description('Adds the by parameter port using the specified log-format expression.'),
      ),
    ),
    enabled: v.pipe(
      v.picklist(['enabled', 'disabled']),
      v.description('Enables or disables insertion of the HTTP Forwarded header field.'),
    ),
    for: v.optional(
      v.pipe(v.boolean(), v.description('Adds the for parameter using the client address.')),
    ),
    for_expr: v.optional(
      v.pipe(
        v.string(),
        v.description('Adds the for parameter using the specified log-format expression.'),
      ),
    ),
    for_port: v.optional(
      v.pipe(v.boolean(), v.description('Adds the for parameter port using the client port.')),
    ),
    for_port_expr: v.optional(
      v.pipe(
        v.string(),
        v.description('Adds the for parameter port using the specified log-format expression.'),
      ),
    ),
    host: v.optional(
      v.pipe(v.boolean(), v.description('Adds the host parameter using the request authority.')),
    ),
    host_expr: v.optional(
      v.pipe(
        v.string(),
        v.description('Adds the host parameter using the specified log-format expression.'),
      ),
    ),
    proto: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Adds the proto parameter using the incoming request protocol.'),
      ),
    ),
  }),
  v.description('Controls insertion of the HTTP Forwarded header field.'),
)

export type Forwarded = v.InferOutput<typeof ForwardedSchema>

export const ForwardforSchema = v.object({
  enabled: v.literal('enabled'),
  except: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
  header: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
  ifnone: v.optional(v.boolean()),
})

export type Forwardfor = v.InferOutput<typeof ForwardforSchema>

export const HashTypeSchema = v.partial(
  v.object({
    function: v.picklist(['sdbm', 'djb2', 'wt6', 'crc32', 'none']),
    method: v.picklist(['map-based', 'consistent']),
    modifier: v.literal('avalanche'),
  }),
)

export type HashType = v.InferOutput<typeof HashTypeSchema>

export const HttpchkParamsSchema = v.partial(
  v.object({
    host: v.string(),
    method: v.picklist([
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
    uri: v.pipe(v.string(), v.regex(/^[^ ]*$/)),
    version: v.string(),
  }),
)

export type HttpchkParams = v.InferOutput<typeof HttpchkParamsSchema>

export const MysqlCheckParamsSchema = v.partial(
  v.object({ client_version: v.picklist(['pre-41', 'post-41']), username: v.string() }),
)

export type MysqlCheckParams = v.InferOutput<typeof MysqlCheckParamsSchema>

export const OriginaltoSchema = v.object({
  enabled: v.literal('enabled'),
  except: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
  header: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
})

export type Originalto = v.InferOutput<typeof OriginaltoSchema>

export const PersistRuleSchema = v.object({
  rdp_cookie_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
  type: v.literal('rdp-cookie'),
})

export type PersistRule = v.InferOutput<typeof PersistRuleSchema>

export const PgsqlCheckParamsSchema = v.partial(v.object({ username: v.string() }))

export type PgsqlCheckParams = v.InferOutput<typeof PgsqlCheckParamsSchema>

export const RedispatchSchema = v.object({
  enabled: v.picklist(['enabled', 'disabled']),
  interval: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
})

export type Redispatch = v.InferOutput<typeof RedispatchSchema>

export const SmtpchkParamsSchema = v.partial(v.object({ domain: v.string(), hello: v.string() }))

export type SmtpchkParams = v.InferOutput<typeof SmtpchkParamsSchema>

export const SourceSchema = v.object({
  address: v.string(),
  address_second: v.optional(v.string()),
  hdr: v.optional(v.string()),
  interface: v.optional(v.string()),
  occ: v.optional(v.string()),
  port: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
  port_second: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
  usesrc: v.optional(v.picklist(['address', 'client', 'clientip', 'hdr_ip'])),
})

export type Source = v.InferOutput<typeof SourceSchema>

export const StatsAuthSchema = v.object({ passwd: v.string(), user: v.string() })

export type StatsAuth = v.InferOutput<typeof StatsAuthSchema>

export const StatsHttpRequestSchema = v.object({
  cond: v.optional(v.string()),
  cond_test: v.optional(v.string()),
  realm: v.optional(v.string()),
  type: v.picklist(['allow', 'deny', 'auth']),
})

export type StatsHttpRequest = v.InferOutput<typeof StatsHttpRequestSchema>

export const StatsOptionsSchema = v.partial(
  v.object({
    stats_admin: v.boolean(),
    stats_admin_cond: v.picklist(['if', 'unless']),
    stats_admin_cond_test: v.string(),
    stats_auths: v.array(StatsAuthSchema),
    stats_enable: v.boolean(),
    stats_hide_version: v.boolean(),
    stats_http_requests: v.array(StatsHttpRequestSchema),
    stats_maxconn: v.pipe(v.number(), v.integer(), v.minValue(1)),
    stats_realm: v.boolean(),
    stats_realm_realm: v.nullable(v.string()),
    stats_refresh_delay: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
    stats_show_desc: v.nullable(v.string()),
    stats_show_legends: v.boolean(),
    stats_show_modules: v.boolean(),
    stats_show_node_name: v.nullable(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    stats_show_version: v.boolean(),
    stats_uri_prefix: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
  }),
)

export type StatsOptions = v.InferOutput<typeof StatsOptionsSchema>

export const ConfigStickTableSchema = v.partial(
  v.object({
    expire: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
    keylen: v.nullable(v.pipe(v.number(), v.integer())),
    metadata: v.record(v.string(), v.object({})),
    nopurge: v.boolean(),
    peers: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
    recv_only: v.boolean(),
    size: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
    srvkey: v.nullable(v.picklist(['addr', 'name'])),
    store: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
    type: v.picklist(['ip', 'ipv6', 'integer', 'string', 'binary']),
    write_to: v.nullable(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
  }),
)

export type ConfigStickTable = v.InferOutput<typeof ConfigStickTableSchema>

export const UseSmallBuffersSchema = v.pipe(
  v.object({
    check: v.optional(v.boolean()),
    enabled: v.picklist(['enabled', 'disabled']),
    l7_retries: v.optional(v.boolean()),
    queue: v.optional(v.boolean()),
  }),
  v.description('Enables support for small buffers for the given categories.'),
)

export type UseSmallBuffers = v.InferOutput<typeof UseSmallBuffersSchema>

export const BackendBaseSchema = v.pipe(
  v.strictObject({
    abortonclose: v.optional(v.picklist(['enabled', 'disabled'])),
    accept_invalid_http_response: v.optional(v.picklist(['enabled', 'disabled'])),
    accept_unsafe_violations_in_http_response: v.optional(v.picklist(['enabled', 'disabled'])),
    adv_check: v.optional(
      v.picklist([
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
    allbackups: v.optional(v.picklist(['enabled', 'disabled'])),
    balance: v.optional(BalanceSchema),
    check_timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    checkcache: v.optional(v.picklist(['enabled', 'disabled'])),
    compression: v.optional(CompressionSchema),
    connect_timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    cookie: v.optional(CookieSchema),
    default_server: v.optional(DefaultServerSchema),
    description: v.optional(v.string()),
    disabled: v.optional(v.boolean()),
    dynamic_cookie_key: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    email_alert: v.optional(EmailAlertSchema),
    enabled: v.optional(v.boolean()),
    error_files: v.optional(v.array(ErrorfileSchema)),
    errorfiles_from_http_errors: v.optional(v.array(ErrorfilesSchema)),
    errorloc302: v.optional(ErrorlocSchema),
    errorloc303: v.optional(ErrorlocSchema),
    external_check: v.optional(v.picklist(['enabled', 'disabled'])),
    external_check_command: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    external_check_path: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    force_persist: v.optional(
      v.pipe(
        v.object({ cond: v.picklist(['if', 'unless']), cond_test: v.string() }),
        v.description(
          'This field is deprecated in favor of force_persist_list, and will be removed in a future release',
        ),
      ),
    ),
    force_persist_list: v.optional(
      v.array(v.object({ cond: v.picklist(['if', 'unless']), cond_test: v.string() })),
    ),
    forwarded: v.optional(ForwardedSchema),
    forwardfor: v.optional(ForwardforSchema),
    from: v.optional(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
    fullconn: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    guid: v.optional(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
    h1_case_adjust_bogus_server: v.optional(v.picklist(['enabled', 'disabled'])),
    hash_balance_factor: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    hash_preserve_affinity: v.optional(v.picklist(['always', 'maxconn', 'maxqueue'])),
    hash_type: v.optional(HashTypeSchema),
    'http-buffer-request': v.optional(v.picklist(['enabled', 'disabled'])),
    'http-drop-request-trailers': v.optional(v.picklist(['enabled', 'disabled'])),
    'http-no-delay': v.optional(v.picklist(['enabled', 'disabled'])),
    http_connection_mode: v.optional(
      v.picklist(['httpclose', 'http-server-close', 'http-keep-alive']),
    ),
    http_keep_alive_timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    http_pretend_keepalive: v.optional(v.picklist(['enabled', 'disabled'])),
    http_request_timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    http_restrict_req_hdr_names: v.optional(v.picklist(['preserve', 'delete', 'reject'])),
    http_reuse: v.optional(v.picklist(['aggressive', 'always', 'never', 'safe'])),
    http_send_name_header: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The header string to use to send the server name'),
      ),
    ),
    httpchk_params: v.optional(HttpchkParamsSchema),
    id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    ignore_persist: v.optional(
      v.pipe(
        v.object({ cond: v.picklist(['if', 'unless']), cond_test: v.string() }),
        v.description(
          'This field is deprecated in favor of ignore_persist_list, and will be removed in a future release',
        ),
      ),
    ),
    ignore_persist_list: v.optional(
      v.array(v.object({ cond: v.picklist(['if', 'unless']), cond_test: v.string() })),
    ),
    independent_streams: v.optional(v.picklist(['enabled', 'disabled'])),
    load_server_state_from_file: v.optional(v.picklist(['global', 'local', 'none'])),
    log_health_checks: v.optional(v.picklist(['enabled', 'disabled'])),
    log_tag: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    max_keep_alive_queue: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    metadata: v.optional(v.record(v.string(), v.object({}))),
    mode: v.optional(v.picklist(['http', 'tcp', 'log'])),
    mysql_check_params: v.optional(MysqlCheckParamsSchema),
    name: v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/)),
    nolinger: v.optional(v.picklist(['enabled', 'disabled'])),
    originalto: v.optional(OriginaltoSchema),
    persist: v.optional(v.picklist(['enabled', 'disabled'])),
    persist_rule: v.optional(PersistRuleSchema),
    pgsql_check_params: v.optional(PgsqlCheckParamsSchema),
    prefer_last_server: v.optional(v.picklist(['enabled', 'disabled'])),
    queue_timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    redispatch: v.optional(RedispatchSchema),
    retries: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    retry_on: v.optional(v.string()),
    server_fin_timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    server_state_file_name: v.optional(v.string()),
    server_timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    smtpchk_params: v.optional(SmtpchkParamsSchema),
    source: v.optional(SourceSchema),
    splice_auto: v.optional(v.picklist(['enabled', 'disabled'])),
    splice_request: v.optional(v.picklist(['enabled', 'disabled'])),
    splice_response: v.optional(v.picklist(['enabled', 'disabled'])),
    spop_check: v.optional(v.picklist(['enabled', 'disabled'])),
    srvtcpka: v.optional(v.picklist(['enabled', 'disabled'])),
    srvtcpka_cnt: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    srvtcpka_idle: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    srvtcpka_intvl: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    stats_options: v.optional(StatsOptionsSchema),
    stick_table: v.optional(ConfigStickTableSchema),
    tarpit_timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    tcp_smart_connect: v.optional(v.picklist(['enabled', 'disabled'])),
    tcpka: v.optional(v.picklist(['enabled', 'disabled'])),
    transparent: v.optional(v.picklist(['enabled', 'disabled'])),
    tunnel_timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    use_fcgi_app: v.optional(v.string()),
    use_small_buffers: v.optional(UseSmallBuffersSchema),
  }),
  v.description('HAProxy backend configuration'),
  v.metadata({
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
  }),
)

export type BackendBase = v.InferOutput<typeof BackendBaseSchema>

export const FilterConfigSchema = v.pipe(
  v.strictObject({
    class: v.picklist([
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
    default_limit: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
        ),
      ),
    ),
    default_period: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
        ),
      ),
    ),
    enabled: v.optional(v.boolean()),
    id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Za-z0-9._-]+$/)),
        v.description(
          'Filter instance identifier. Required by trace, spoe, cache-store, fcgi,\nbandwidth limitation and lua classes. It is the cache name for cache-store,\nthe FCGI application name for fcgi and the registered Lua filter name for lua.',
        ),
      ),
    ),
    key: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
        ),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
        ),
      ),
    ),
    lua_args: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Arguments passed to the filter registered as lua.<id>. Their meaning is\ndefined by the Lua script.',
        ),
      ),
    ),
    metadata: v.optional(v.record(v.string(), v.object({}))),
    min_size: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
        ),
      ),
    ),
    spoe_config: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    spoe_engine: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    table: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
        ),
      ),
    ),
    trace_hexdump: v.optional(v.boolean()),
    trace_max_fwd: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    trace_quiet: v.optional(v.boolean()),
    trace_rnd_forwarding: v.optional(v.boolean()),
    trace_rnd_parsing: v.optional(v.boolean()),
  }),
  v.description('HAProxy filter instance configuration'),
  v.metadata({ examples: [{ class: 'trace', id: 'name', trace_rnd_parsing: true }] }),
)

export type FilterConfig = v.InferOutput<typeof FilterConfigSchema>

export const FilterConfigsSchema = v.pipe(
  v.array(FilterConfigSchema),
  v.description('HAProxy filter configurations array (corresponds to filter-config directive)'),
)

export type FilterConfigs = v.InferOutput<typeof FilterConfigsSchema>

export const FilterSchema = v.pipe(
  v.strictObject({
    app_name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        v.description('Name of the fcgi-app section this filter will use.'),
      ),
    ),
    bandwidth_limit_name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        v.description(
          "Filter name that will be used by 'set-bandwidth-limit' actions to reference a specific bandwidth limitation filter",
        ),
      ),
    ),
    cache_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    default_limit: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
        ),
      ),
    ),
    default_period: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
        ),
      ),
    ),
    key: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
        ),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
        ),
      ),
    ),
    lua_args: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Optional arguments passed to the Lua filter constructor.'),
      ),
    ),
    lua_name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        v.description(
          "Name of the Lua filter as registered by core.register_filter(), used in the 'filter lua.<name>' directive.",
        ),
      ),
    ),
    metadata: v.optional(v.record(v.string(), v.object({}))),
    min_size: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
        ),
      ),
    ),
    spoe_config: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    spoe_engine: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    table: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
        ),
      ),
    ),
    trace_hexdump: v.optional(v.boolean()),
    trace_max_fwd: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    trace_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    trace_quiet: v.optional(v.boolean()),
    trace_rnd_forwarding: v.optional(v.boolean()),
    trace_rnd_parsing: v.optional(v.boolean()),
    type: v.picklist([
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
  v.description('HAProxy filters'),
  v.metadata({ examples: [{ trace_name: 'name', trace_rnd_parsing: true, type: 'trace' }] }),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const FiltersSchema = v.pipe(
  v.array(FilterSchema),
  v.description('HAProxy filters array (corresponds to filter directive)'),
)

export type Filters = v.InferOutput<typeof FiltersSchema>

export const FilterSelectorSchema = v.pipe(
  v.strictObject({
    class: v.pipe(v.string(), v.regex(/^[A-Za-z0-9._-]+$/)),
    id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Za-z0-9._-]+$/)),
        v.description(
          'Filter instance identifier. Required by trace, spoe, cache-store, fcgi,\nbandwidth limitation and lua classes.',
        ),
      ),
    ),
  }),
  v.description('Filter class or class/instance reference'),
)

export type FilterSelector = v.InferOutput<typeof FilterSelectorSchema>

export const FilterRuleSchema = v.pipe(
  v.strictObject({
    filters: v.pipe(v.array(FilterSelectorSchema), v.minLength(1)),
    metadata: v.optional(v.record(v.string(), v.object({}))),
    type: v.picklist(['enable', 'disable']),
  }),
  v.description('Ordered filter enable or disable operation'),
  v.metadata({
    examples: [{ filters: [{ class: 'trace', id: 'A' }, { class: 'trace' }], type: 'enable' }],
  }),
)

export type FilterRule = v.InferOutput<typeof FilterRuleSchema>

export const FilterRulesSchema = v.pipe(
  v.array(FilterRuleSchema),
  v.description(
    'HAProxy filter enable/disable rules array (corresponds to filter-enable and filter-disable directives)',
  ),
)

export type FilterRules = v.InferOutput<typeof FilterRulesSchema>

export const FilterSequenceRuleSchema = v.strictObject({
  direction: v.picklist(['before', 'after']),
  instance: FilterSelectorSchema,
  target: FilterSelectorSchema,
})

export type FilterSequenceRule = v.InferOutput<typeof FilterSequenceRuleSchema>

export const FilterSequenceSchema = v.pipe(
  v.strictObject({
    metadata: v.optional(v.record(v.string(), v.object({}))),
    rules: v.pipe(v.array(FilterSequenceRuleSchema), v.minLength(1)),
    side: v.picklist(['global', 'request', 'response']),
  }),
  v.description('Ordered filter sequence rule line'),
  v.metadata({
    examples: [
      { rules: [{ direction: 'before', instance: 'trace/A', target: 'trace/B' }], side: 'request' },
    ],
  }),
)

export type FilterSequence = v.InferOutput<typeof FilterSequenceSchema>

export const FilterSequencesSchema = v.pipe(
  v.array(FilterSequenceSchema),
  v.description('HAProxy filter sequence lines array (corresponds to filter-sequence directive)'),
)

export type FilterSequences = v.InferOutput<typeof FilterSequencesSchema>

export const HttpAfterResponseRuleSchema = v.pipe(
  v.strictObject({
    acl_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    acl_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    capture_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    capture_len: v.optional(v.pipe(v.number(), v.integer())),
    capture_sample: v.optional(
      v.pipe(v.string(), v.regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
    ),
    cond: v.optional(v.picklist(['if', 'unless'])),
    cond_test: v.optional(v.string()),
    hdr_expr: v.optional(v.string()),
    hdr_format: v.optional(v.string()),
    hdr_match: v.optional(v.string()),
    hdr_method: v.optional(v.string()),
    hdr_name: v.optional(v.string()),
    hdr_prefix: v.optional(v.string()),
    log_level: v.optional(
      v.picklist(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent']),
    ),
    log_profile: v.optional(v.string()),
    loggers: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
        v.description(
          'Names of the loggers sections to log to instead of the loggers of the proxy.',
        ),
      ),
    ),
    map_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    map_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    map_valuefmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    metadata: v.optional(v.record(v.string(), v.object({}))),
    sc_expr: v.optional(v.string()),
    sc_id: v.optional(v.pipe(v.number(), v.integer())),
    sc_idx: v.optional(v.pipe(v.number(), v.integer())),
    sc_int: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    status: v.optional(v.pipe(v.number(), v.integer(), v.minValue(100), v.maxValue(999))),
    status_reason: v.optional(v.string()),
    strict_mode: v.optional(v.picklist(['on', 'off'])),
    type: v.picklist([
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
    var_expr: v.optional(v.string()),
    var_format: v.optional(v.string()),
    var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
  }),
  v.description(
    'HAProxy HTTP after response rule configuration (corresponds to http-after-response directives)',
  ),
  v.metadata({
    examples: [
      {
        cond: 'unless',
        cond_test: '{ src 192.168.0.0/16 }',
        hdr_format: 'max-age=31536000',
        hdr_name: 'Strict-Transport-Security',
        type: 'set-header',
      },
    ],
  }),
)

export type HttpAfterResponseRule = v.InferOutput<typeof HttpAfterResponseRuleSchema>

export const HttpAfterResponseRulesSchema = v.pipe(
  v.array(HttpAfterResponseRuleSchema),
  v.description(
    'HAProxy HTTP after response rules array (corresponds to http-after-response directives)',
  ),
)

export type HttpAfterResponseRules = v.InferOutput<typeof HttpAfterResponseRulesSchema>

export const ReturnHeaderSchema = v.object({ fmt: v.string(), name: v.string() })

export type ReturnHeader = v.InferOutput<typeof ReturnHeaderSchema>

export const HttpCheckSchema = v.object({
  addr: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
  alpn: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
  body: v.optional(v.string()),
  body_log_format: v.optional(v.string()),
  check_comment: v.optional(v.string()),
  default: v.optional(v.boolean()),
  error_status: v.optional(v.picklist(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON'])),
  exclamation_mark: v.optional(v.boolean()),
  headers: v.optional(v.array(ReturnHeaderSchema)),
  linger: v.optional(v.boolean()),
  match: v.optional(v.picklist(['status', 'rstatus', 'hdr', 'fhdr', 'string', 'rstring'])),
  metadata: v.optional(v.record(v.string(), v.object({}))),
  method: v.optional(
    v.picklist(['HEAD', 'PUT', 'POST', 'GET', 'TRACE', 'PATCH', 'DELETE', 'CONNECT', 'OPTIONS']),
  ),
  min_recv: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  ok_status: v.optional(v.picklist(['L7OK', 'L7OKC', 'L6OK', 'L4OK'])),
  on_error: v.optional(v.string()),
  on_success: v.optional(v.string()),
  pattern: v.optional(v.string()),
  port: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)))),
  port_string: v.optional(v.string()),
  proto: v.optional(v.string()),
  send_proxy: v.optional(v.boolean()),
  sni: v.optional(v.string()),
  ssl: v.optional(v.boolean()),
  'status-code': v.optional(v.string()),
  tout_status: v.optional(v.picklist(['L7TOUT', 'L6TOUT', 'L4TOUT'])),
  type: v.picklist([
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
  uri: v.optional(v.string()),
  uri_log_format: v.optional(v.string()),
  var_expr: v.optional(v.string()),
  var_format: v.optional(v.string()),
  var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
  var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
  version: v.optional(v.string()),
  via_socks4: v.optional(v.boolean()),
})

export type HttpCheck = v.InferOutput<typeof HttpCheckSchema>

export const HttpChecksSchema = v.array(HttpCheckSchema)

export type HttpChecks = v.InferOutput<typeof HttpChecksSchema>

export const HttpErrorRuleSchema = v.pipe(
  v.strictObject({
    metadata: v.optional(v.record(v.string(), v.object({}))),
    return_content: v.optional(v.string()),
    return_content_format: v.optional(
      v.picklist([
        'default-errorfiles',
        'errorfile',
        'errorfiles',
        'file',
        'lf-file',
        'string',
        'lf-string',
      ]),
    ),
    return_content_type: v.optional(v.nullable(v.string())),
    return_hdrs: v.optional(v.array(ReturnHeaderSchema)),
    status: v.union([
      v.literal(200),
      v.literal(400),
      v.literal(401),
      v.literal(403),
      v.literal(404),
      v.literal(405),
      v.literal(407),
      v.literal(408),
      v.literal(410),
      v.literal(413),
      v.literal(425),
      v.literal(429),
      v.literal(500),
      v.literal(501),
      v.literal(502),
      v.literal(503),
      v.literal(504),
    ]),
    type: v.literal('status'),
  }),
  v.description('HAProxy HTTP error rule configuration (corresponds to http-error directives)'),
  v.metadata({ examples: [{ index: 0, status: 425, type: 'status' }] }),
)

export type HttpErrorRule = v.InferOutput<typeof HttpErrorRuleSchema>

export const HttpErrorRulesSchema = v.pipe(
  v.array(HttpErrorRuleSchema),
  v.description('HAProxy HTTP error rules array (corresponds to http-error directives)'),
)

export type HttpErrorRules = v.InferOutput<typeof HttpErrorRulesSchema>

export const HttpRequestRuleSchema = v.pipe(
  v.strictObject({
    acl_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    acl_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    auth_realm: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    bandwidth_limit_limit: v.optional(v.string()),
    bandwidth_limit_name: v.optional(v.string()),
    bandwidth_limit_period: v.optional(v.string()),
    cache_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    capture_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    capture_len: v.optional(v.pipe(v.number(), v.integer())),
    capture_sample: v.optional(
      v.pipe(v.string(), v.regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
    ),
    cond: v.optional(v.picklist(['if', 'unless'])),
    cond_test: v.optional(v.string()),
    deny_status: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(599))),
    ),
    expr: v.optional(v.string()),
    hdr_expr: v.optional(v.string()),
    hdr_format: v.optional(v.string()),
    hdr_match: v.optional(v.string()),
    hdr_method: v.optional(v.string()),
    hdr_name: v.optional(v.string()),
    hdr_prefix: v.optional(v.string()),
    hint_format: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    hint_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    log_level: v.optional(
      v.picklist(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent']),
    ),
    log_profile: v.optional(v.string()),
    loggers: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
        v.description(
          'Names of the loggers sections to log to instead of the loggers of the proxy.',
        ),
      ),
    ),
    lua_action: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    lua_params: v.optional(v.string()),
    map_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    map_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    map_valuefmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    mark_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
    metadata: v.optional(v.record(v.string(), v.object({}))),
    method_fmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    nice_value: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024))),
    no_early_hints: v.optional(v.boolean()),
    normalizer: v.optional(
      v.picklist([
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
    normalizer_full: v.optional(v.boolean()),
    normalizer_strict: v.optional(v.boolean()),
    path_fmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    path_match: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    protocol: v.optional(v.picklist(['ipv4', 'ipv6'])),
    'query-fmt': v.optional(v.string()),
    redir_code: v.optional(
      v.nullable(
        v.union([v.literal(301), v.literal(302), v.literal(303), v.literal(307), v.literal(308)]),
      ),
    ),
    redir_option: v.optional(v.string()),
    redir_type: v.optional(v.picklist(['location', 'prefix', 'scheme'])),
    redir_value: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    resolvers: v.optional(v.string()),
    return_content: v.optional(v.string()),
    return_content_format: v.optional(
      v.picklist([
        'default-errorfiles',
        'errorfile',
        'errorfiles',
        'file',
        'lf-file',
        'string',
        'lf-string',
      ]),
    ),
    return_content_type: v.optional(v.nullable(v.string())),
    return_hdrs: v.optional(v.array(ReturnHeaderSchema)),
    return_status_code: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(599))),
    ),
    rst_ttl: v.optional(v.pipe(v.number(), v.integer())),
    sc_expr: v.optional(v.string()),
    sc_id: v.optional(v.pipe(v.number(), v.integer())),
    sc_idx: v.optional(v.pipe(v.number(), v.integer())),
    sc_int: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    service_name: v.optional(v.string()),
    spoe_engine: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    spoe_group: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    strict_mode: v.optional(v.picklist(['on', 'off'])),
    timeout: v.optional(v.string()),
    timeout_type: v.optional(
      v.picklist(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel']),
    ),
    tos_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
    track_sc_key: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    track_sc_stick_counter: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    track_sc_table: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    type: v.picklist([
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
    'uri-fmt': v.optional(v.string()),
    'uri-match': v.optional(v.string()),
    var_expr: v.optional(v.string()),
    var_format: v.optional(v.string()),
    var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    wait_at_least: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    wait_time: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
  }),
  v.description('HAProxy HTTP request rule configuration (corresponds to http-request directives)'),
  v.metadata({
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
  }),
)

export type HttpRequestRule = v.InferOutput<typeof HttpRequestRuleSchema>

export const HttpRequestRulesSchema = v.pipe(
  v.array(HttpRequestRuleSchema),
  v.description('HAProxy HTTP request rules array (corresponds to http-request directives)'),
)

export type HttpRequestRules = v.InferOutput<typeof HttpRequestRulesSchema>

export const HttpResponseRuleSchema = v.pipe(
  v.strictObject({
    acl_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    acl_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    bandwidth_limit_limit: v.optional(v.string()),
    bandwidth_limit_name: v.optional(v.string()),
    bandwidth_limit_period: v.optional(v.string()),
    cache_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    capture_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    capture_sample: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    cond: v.optional(v.picklist(['if', 'unless'])),
    cond_test: v.optional(v.string()),
    deny_status: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(599))),
    ),
    expr: v.optional(v.string()),
    hdr_expr: v.optional(v.string()),
    hdr_format: v.optional(v.string()),
    hdr_match: v.optional(v.string()),
    hdr_method: v.optional(v.string()),
    hdr_name: v.optional(v.string()),
    hdr_prefix: v.optional(v.string()),
    log_level: v.optional(
      v.picklist(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent']),
    ),
    log_profile: v.optional(v.string()),
    loggers: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
        v.description(
          'Names of the loggers sections to log to instead of the loggers of the proxy.',
        ),
      ),
    ),
    lua_action: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    lua_params: v.optional(v.string()),
    map_file: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    map_keyfmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    map_valuefmt: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    mark_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
    metadata: v.optional(v.record(v.string(), v.object({}))),
    nice_value: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024))),
    redir_code: v.optional(
      v.nullable(
        v.union([v.literal(301), v.literal(302), v.literal(303), v.literal(307), v.literal(308)]),
      ),
    ),
    redir_option: v.optional(v.string()),
    redir_type: v.optional(v.picklist(['location', 'prefix', 'scheme'])),
    redir_value: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    return_content: v.optional(v.string()),
    return_content_format: v.optional(
      v.picklist([
        'default-errorfiles',
        'errorfile',
        'errorfiles',
        'file',
        'lf-file',
        'string',
        'lf-string',
      ]),
    ),
    return_content_type: v.optional(v.nullable(v.string())),
    return_hdrs: v.optional(v.array(ReturnHeaderSchema)),
    return_status_code: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(599))),
    ),
    rst_ttl: v.optional(v.pipe(v.number(), v.integer())),
    sc_expr: v.optional(v.string()),
    sc_id: v.optional(v.pipe(v.number(), v.integer())),
    sc_idx: v.optional(v.pipe(v.number(), v.integer())),
    sc_int: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    spoe_engine: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    spoe_group: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    status: v.optional(v.pipe(v.number(), v.integer(), v.minValue(100), v.maxValue(999))),
    status_reason: v.optional(v.string()),
    strict_mode: v.optional(v.picklist(['on', 'off'])),
    timeout: v.optional(v.string()),
    timeout_type: v.optional(
      v.picklist(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel']),
    ),
    tos_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
    track_sc_key: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    track_sc_stick_counter: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    track_sc_table: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    type: v.picklist([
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
    var_expr: v.optional(v.string()),
    var_format: v.optional(v.string()),
    var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    wait_at_least: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    wait_time: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
  }),
  v.description(
    'HAProxy HTTP response rule configuration (corresponds to http-response directives)',
  ),
  v.metadata({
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
  }),
)

export type HttpResponseRule = v.InferOutput<typeof HttpResponseRuleSchema>

export const HttpResponseRulesSchema = v.pipe(
  v.array(HttpResponseRuleSchema),
  v.description('HAProxy HTTP response rules array (corresponds to http-response directives)'),
)

export type HttpResponseRules = v.InferOutput<typeof HttpResponseRulesSchema>

export const LogTargetSchema = v.pipe(
  v.partial(
    v.strictObject({
      address: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
      facility: v.picklist([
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
      format: v.picklist([
        'local',
        'rfc3164',
        'rfc5424',
        'priority',
        'short',
        'timed',
        'iso',
        'raw',
      ]),
      global: v.boolean(),
      length: v.pipe(v.number(), v.integer()),
      level: v.picklist(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug']),
      loggers: v.pipe(
        v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
        v.description(
          'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
        ),
      ),
      metadata: v.record(v.string(), v.object({})),
      minlevel: v.picklist(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug']),
      nolog: v.boolean(),
      profile: v.string(),
      sample_range: v.string(),
      sample_size: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description('Per-instance logging of events and traffic.'),
)

export type LogTarget = v.InferOutput<typeof LogTargetSchema>

export const LogTargetsSchema = v.pipe(
  v.array(LogTargetSchema),
  v.description('HAProxy log target array (corresponds to log directives)'),
)

export type LogTargets = v.InferOutput<typeof LogTargetsSchema>

export const ServerSwitchingRuleSchema = v.pipe(
  v.strictObject({
    cond: v.optional(v.picklist(['if', 'unless'])),
    cond_test: v.optional(v.string()),
    metadata: v.optional(v.record(v.string(), v.object({}))),
    target_server: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
  }),
  v.description(
    'HAProxy server switching rule configuration (corresponds to use-server directive)',
  ),
  v.metadata({
    examples: [
      { cond: 'if', cond_test: '{ req.ssl_sni -i www.example.com }', target_server: 'www' },
    ],
  }),
)

export type ServerSwitchingRule = v.InferOutput<typeof ServerSwitchingRuleSchema>

export const ServerSwitchingRulesSchema = v.pipe(
  v.array(ServerSwitchingRuleSchema),
  v.description(
    'HAProxy backend server switching rules array (corresponds to use-server directives)',
  ),
)

export type ServerSwitchingRules = v.InferOutput<typeof ServerSwitchingRulesSchema>

export const ServerTemplateSchema = v.pipe(
  v.intersect([
    ServerParamsSchema,
    v.object({
      fqdn: v.string(),
      id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      metadata: v.optional(v.record(v.string(), v.object({}))),
      num_or_range: v.string(),
      port: v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
      ),
      prefix: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
    }),
  ]),
  v.description('Set a template to initialize servers with shared parameters.'),
  v.metadata({ examples: [{ fqdn: 'google.com', num_or_range: '1-3', port: 80, prefix: 'srv' }] }),
)

export type ServerTemplate = v.InferOutput<typeof ServerTemplateSchema>

export const ServerSchema = v.pipe(
  v.intersect([
    ServerParamsSchema,
    v.object({
      address: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
      id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      metadata: v.optional(v.record(v.string(), v.object({}))),
      name: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
      port: v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
      ),
    }),
  ]),
  v.description('HAProxy backend server configuration'),
  v.metadata({ examples: [{ address: '10.1.1.1', name: 'www', port: 8080 }] }),
)

export type Server = v.InferOutput<typeof ServerSchema>

export const StickRuleSchema = v.pipe(
  v.strictObject({
    cond: v.optional(v.picklist(['if', 'unless'])),
    cond_test: v.optional(v.string()),
    metadata: v.optional(v.record(v.string(), v.object({}))),
    pattern: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
    table: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    type: v.picklist(['match', 'on', 'store-request', 'store-response']),
  }),
  v.description(
    'Define a pattern used to create an entry in a stickiness table or matching condition or associate a user to a server.',
  ),
  v.metadata({ examples: [{ pattern: 'src', type: 'match' }] }),
)

export type StickRule = v.InferOutput<typeof StickRuleSchema>

export const StickRulesSchema = v.pipe(
  v.array(StickRuleSchema),
  v.description(
    'HAProxy backend stick rules array (corresponds to stick store-request, stick match, stick on, stick store-response)',
  ),
)

export type StickRules = v.InferOutput<typeof StickRulesSchema>

export const TcpCheckSchema = v.object({
  action: v.picklist([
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
  addr: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
  alpn: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
  check_comment: v.optional(v.string()),
  data: v.optional(v.string()),
  default: v.optional(v.boolean()),
  error_status: v.optional(v.picklist(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON'])),
  exclamation_mark: v.optional(v.boolean()),
  fmt: v.optional(v.string()),
  hex_fmt: v.optional(v.string()),
  hex_string: v.optional(v.string()),
  linger: v.optional(v.boolean()),
  match: v.optional(
    v.picklist(['string', 'rstring', 'string-lf', 'binary', 'rbinary', 'binary-lf']),
  ),
  metadata: v.optional(v.record(v.string(), v.object({}))),
  min_recv: v.optional(v.pipe(v.number(), v.integer())),
  ok_status: v.optional(v.picklist(['L7OK', 'L7OKC', 'L6OK', 'L4OK'])),
  on_error: v.optional(v.string()),
  on_success: v.optional(v.string()),
  pattern: v.optional(v.string()),
  port: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)))),
  port_string: v.optional(v.string()),
  proto: v.optional(v.string()),
  send_proxy: v.optional(v.boolean()),
  sni: v.optional(v.string()),
  ssl: v.optional(v.boolean()),
  'status-code': v.optional(v.string()),
  tout_status: v.optional(v.picklist(['L7TOUT', 'L6TOUT', 'L4TOUT'])),
  var_expr: v.optional(v.string()),
  var_fmt: v.optional(v.string()),
  var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
  var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
  via_socks4: v.optional(v.boolean()),
})

export type TcpCheck = v.InferOutput<typeof TcpCheckSchema>

export const TcpChecksSchema = v.array(TcpCheckSchema)

export type TcpChecks = v.InferOutput<typeof TcpChecksSchema>

export const TcpRequestRuleSchema = v.pipe(
  v.strictObject({
    action: v.optional(
      v.picklist([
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
    bandwidth_limit_limit: v.optional(v.string()),
    bandwidth_limit_name: v.optional(v.string()),
    bandwidth_limit_period: v.optional(v.string()),
    capture_len: v.optional(v.pipe(v.number(), v.integer())),
    capture_sample: v.optional(
      v.pipe(v.string(), v.regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
    ),
    cond: v.optional(v.picklist(['if', 'unless'])),
    cond_test: v.optional(v.string()),
    expr: v.optional(v.string()),
    gpt_value: v.optional(v.string()),
    log_level: v.optional(
      v.picklist(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent']),
    ),
    log_profile: v.optional(v.string()),
    loggers: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
        v.description(
          'Names of the loggers sections to log to instead of the loggers of the proxy.',
        ),
      ),
    ),
    lua_action: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    lua_params: v.optional(v.string()),
    mark_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
    metadata: v.optional(v.record(v.string(), v.object({}))),
    nice_value: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024))),
    resolve_protocol: v.optional(v.picklist(['ipv4', 'ipv6'])),
    resolve_resolvers: v.optional(v.string()),
    resolve_var: v.optional(v.string()),
    rst_ttl: v.optional(v.pipe(v.number(), v.integer())),
    sc_idx: v.optional(v.string()),
    sc_inc_id: v.optional(v.string()),
    sc_int: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    server_name: v.optional(v.string()),
    service_name: v.optional(v.string()),
    spoe_engine_name: v.optional(v.string()),
    spoe_group_name: v.optional(v.string()),
    switch_mode_proto: v.optional(v.string()),
    timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    tos_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
    track_key: v.optional(v.string()),
    track_stick_counter: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    track_table: v.optional(v.string()),
    type: v.picklist(['connection', 'content', 'inspect-delay', 'session']),
    var_format: v.optional(v.string()),
    var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
  }),
  v.description('HAProxy TCP Request Rule configuration (corresponds to tcp-request)'),
  v.metadata({
    examples: [{ cond: 'if', cond_test: '{ src 192.168.0.0/16 }', index: 0, type: 'connection' }],
  }),
)

export type TcpRequestRule = v.InferOutput<typeof TcpRequestRuleSchema>

export const TcpRequestRulesSchema = v.pipe(
  v.array(TcpRequestRuleSchema),
  v.description('HAProxy TCP request rules array (corresponds to tcp-request directive)'),
)

export type TcpRequestRules = v.InferOutput<typeof TcpRequestRulesSchema>

export const TcpResponseRuleSchema = v.pipe(
  v.strictObject({
    action: v.optional(
      v.picklist([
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
    bandwidth_limit_limit: v.optional(v.string()),
    bandwidth_limit_name: v.optional(v.string()),
    bandwidth_limit_period: v.optional(v.string()),
    cond: v.optional(v.picklist(['if', 'unless'])),
    cond_test: v.optional(v.string()),
    expr: v.optional(v.string()),
    log_level: v.optional(
      v.picklist(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent']),
    ),
    log_profile: v.optional(v.string()),
    loggers: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
        v.description(
          'Names of the loggers sections to log to instead of the loggers of the proxy.',
        ),
      ),
    ),
    lua_action: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    lua_params: v.optional(v.string()),
    mark_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
    metadata: v.optional(v.record(v.string(), v.object({}))),
    nice_value: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1024), v.maxValue(1024))),
    rst_ttl: v.optional(v.pipe(v.number(), v.integer())),
    sc_expr: v.optional(v.string()),
    sc_id: v.optional(v.pipe(v.number(), v.integer())),
    sc_idx: v.optional(v.pipe(v.number(), v.integer())),
    sc_int: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    spoe_engine: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    spoe_group: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    tos_value: v.optional(v.pipe(v.string(), v.regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/))),
    type: v.picklist(['content', 'inspect-delay']),
    var_format: v.optional(v.string()),
    var_name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    var_scope: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
  }),
  v.description('HAProxy TCP Response Rule configuration (corresponds to tcp-response)'),
  v.metadata({
    examples: [{ cond: 'if', cond_test: '{ src 192.168.0.0/16 }', index: 0, type: 'content' }],
  }),
)

export type TcpResponseRule = v.InferOutput<typeof TcpResponseRuleSchema>

export const TcpResponseRulesSchema = v.pipe(
  v.array(TcpResponseRuleSchema),
  v.description('HAProxy TCP response rules array (corresponds to tcp-response directive)'),
)

export type TcpResponseRules = v.InferOutput<typeof TcpResponseRulesSchema>

export const BackendSchema = v.pipe(
  v.intersect([
    BackendBaseSchema,
    v.partial(
      v.object({
        acl_list: AclsSchema,
        filter_config_list: FilterConfigsSchema,
        filter_list: FiltersSchema,
        filter_rule_list: FilterRulesSchema,
        filter_sequence_list: FilterSequencesSchema,
        http_after_response_rule_list: HttpAfterResponseRulesSchema,
        http_check_list: HttpChecksSchema,
        http_error_rule_list: HttpErrorRulesSchema,
        http_request_rule_list: HttpRequestRulesSchema,
        http_response_rule_list: HttpResponseRulesSchema,
        log_target_list: LogTargetsSchema,
        server_switching_rule_list: ServerSwitchingRulesSchema,
        server_templates: v.record(v.string(), ServerTemplateSchema),
        servers: v.record(v.string(), ServerSchema),
        stick_rule_list: StickRulesSchema,
        tcp_check_rule_list: TcpChecksSchema,
        tcp_request_rule_list: TcpRequestRulesSchema,
        tcp_response_rule_list: TcpResponseRulesSchema,
      }),
    ),
  ]),
  v.description('Backend with all its children resources'),
)

export type Backend = v.InferOutput<typeof BackendSchema>

export const BackendSwitchingRuleSchema = v.pipe(
  v.strictObject({
    cond: v.optional(v.picklist(['if', 'unless'])),
    cond_test: v.optional(v.string()),
    metadata: v.optional(v.record(v.string(), v.object({}))),
    name: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
  }),
  v.description(
    'HAProxy backend switching rule configuration (corresponds to use_backend directive)',
  ),
  v.metadata({
    examples: [
      {
        cond: 'if',
        cond_test: '{ req.ssl_sni -i www.example.com }',
        index: 0,
        name: 'test_backend',
      },
    ],
  }),
)

export type BackendSwitchingRule = v.InferOutput<typeof BackendSwitchingRuleSchema>

export const BackendSwitchingRulesSchema = v.pipe(
  v.array(BackendSwitchingRuleSchema),
  v.description('HAProxy backend switching rules array (corresponds to use_backend directives)'),
)

export type BackendSwitchingRules = v.InferOutput<typeof BackendSwitchingRulesSchema>

export const BackendsSchema = v.pipe(
  v.array(BackendSchema),
  v.description('HAProxy backends array'),
)

export type Backends = v.InferOutput<typeof BackendsSchema>

export const BindParamsSchema = v.partial(
  v.strictObject({
    accept_netscaler_cip: v.pipe(v.number(), v.integer()),
    accept_proxy: v.boolean(),
    allow_0rtt: v.boolean(),
    alpn: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
    backlog: v.string(),
    ca_ignore_err: v.string(),
    ca_sign_file: v.string(),
    ca_sign_pass: v.string(),
    ca_verify_file: v.string(),
    cc: v.string(),
    ciphers: v.string(),
    ciphersuites: v.string(),
    client_sigalgs: v.string(),
    crl_file: v.string(),
    crt_ignore_err: v.string(),
    crt_list: v.pipe(
      v.string(),
      v.description(
        "All of the certificate list files delimited by ':' as mentioned as a crt-list on the bind line.",
      ),
    ),
    curves: v.string(),
    default_crt_list: v.array(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    defer_accept: v.boolean(),
    ecdhe: v.string(),
    expose_fd_listeners: v.boolean(),
    force_sslv3: v.pipe(
      v.boolean(),
      v.description(
        'This field is deprecated in favor of sslv3, and will be removed in a future release',
      ),
    ),
    force_strict_sni: v.picklist(['enabled', 'disabled']),
    force_tlsv10: v.pipe(
      v.boolean(),
      v.description(
        'This field is deprecated in favor of tlsv10, and will be removed in a future release',
      ),
    ),
    force_tlsv11: v.pipe(
      v.boolean(),
      v.description(
        'This field is deprecated in favor of tlsv11, and will be removed in a future release',
      ),
    ),
    force_tlsv12: v.pipe(
      v.boolean(),
      v.description(
        'This field is deprecated in favor of tlsv12, and will be removed in a future release',
      ),
    ),
    force_tlsv13: v.pipe(
      v.boolean(),
      v.description(
        'This field is deprecated in favor of tlsv13, and will be removed in a future release',
      ),
    ),
    generate_certificates: v.boolean(),
    gid: v.pipe(v.number(), v.integer()),
    group: v.string(),
    guid_prefix: v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/)),
    http_hardening: v.pipe(
      v.pipe(v.string(), v.regex(/^[^\s]+$/)),
      v.description(
        'Name of the http-hardening profile applied to connections accepted on this bind,\nor "auto" to use no explicit profile.\n',
      ),
    ),
    id: v.string(),
    idle_ping: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
    interface: v.string(),
    ktls: v.picklist(['on', 'off']),
    label: v.string(),
    level: v.pipe(v.picklist(['user', 'operator', 'admin']), v.metadata({ examples: ['user'] })),
    maxconn: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1234] })),
    mode: v.string(),
    mss: v.string(),
    namespace: v.pipe(v.string(), v.metadata({ examples: ['app'] })),
    nbconn: v.pipe(v.number(), v.integer()),
    nice: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    no_alpn: v.boolean(),
    no_ca_names: v.boolean(),
    no_sslv3: v.pipe(
      v.boolean(),
      v.description(
        'This field is deprecated in favor of sslv3, and will be removed in a future release',
      ),
    ),
    no_strict_sni: v.boolean(),
    no_tls_tickets: v.pipe(
      v.boolean(),
      v.description(
        'This field is deprecated in favor of tls_tickets, and will be removed in a future release',
      ),
    ),
    no_tlsv10: v.pipe(
      v.boolean(),
      v.description(
        'This field is deprecated in favor of tlsv10, and will be removed in a future release',
      ),
    ),
    no_tlsv11: v.pipe(
      v.boolean(),
      v.description(
        'This field is deprecated in favor of tlsv11, and will be removed in a future release',
      ),
    ),
    no_tlsv12: v.pipe(
      v.boolean(),
      v.description(
        'This field is deprecated in favor of tlsv12, and will be removed in a future release',
      ),
    ),
    no_tlsv13: v.pipe(
      v.boolean(),
      v.description(
        'This field is deprecated in favor of tlsv13, and will be removed in a future release',
      ),
    ),
    npn: v.string(),
    prefer_client_ciphers: v.boolean(),
    proto: v.string(),
    'quic-cc-algo': v.picklist(['cubic', 'newreno', 'bbr', 'nocc']),
    'quic-force-retry': v.boolean(),
    'quic-socket': v.picklist(['connection', 'listener']),
    quic_cc_algo_burst_size: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1024)),
    ),
    quic_cc_algo_max_window: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(4194304)),
    ),
    severity_output: v.pipe(
      v.picklist(['none', 'number', 'string']),
      v.metadata({ examples: ['none'] }),
    ),
    shards: v.pipe(v.string(), v.regex(/^(by-thread|by-group|[0-9]+)$/)),
    sigalgs: v.string(),
    ssl: v.boolean(),
    ssl_cafile: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
    ssl_certificate: v.pipe(
      v.pipe(v.string(), v.regex(/^[^\s]+$/)),
      v.description(
        "All of the certificates delimited by ':' as mentioned as a crt on the bind line.",
      ),
    ),
    ssl_max_ver: v.picklist(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3']),
    ssl_min_ver: v.picklist(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3']),
    sslv3: v.picklist(['enabled', 'disabled']),
    strict_sni: v.boolean(),
    tcp_md5sig: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
    tcp_ss: v.pipe(
      v.union([v.literal(1), v.literal(2), v.literal(3)]),
      v.description(
        'Sets the TCP Save SYN option for all incoming connections instantiated from this listening socket',
      ),
    ),
    tcp_user_timeout: v.nullable(v.pipe(v.number(), v.integer())),
    tfo: v.boolean(),
    thread: v.string(),
    tls_ticket_keys: v.string(),
    tls_tickets: v.picklist(['enabled', 'disabled']),
    tlsv10: v.picklist(['enabled', 'disabled']),
    tlsv11: v.picklist(['enabled', 'disabled']),
    tlsv12: v.picklist(['enabled', 'disabled']),
    tlsv13: v.picklist(['enabled', 'disabled']),
    transparent: v.boolean(),
    uid: v.string(),
    user: v.string(),
    v4v6: v.boolean(),
    v6only: v.boolean(),
    verify: v.pipe(
      v.picklist(['none', 'optional', 'required']),
      v.metadata({ examples: ['none'] }),
    ),
  }),
)

export type BindParams = v.InferOutput<typeof BindParamsSchema>

export const BindSchema = v.pipe(
  v.intersect([
    BindParamsSchema,
    v.strictObject({
      address: v.optional(
        v.pipe(v.pipe(v.string(), v.regex(/^[^\s]+$/)), v.metadata({ examples: ['127.0.0.1'] })),
      ),
      metadata: v.optional(v.record(v.string(), v.object({}))),
      name: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
      port: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
          v.metadata({ examples: [80] }),
        ),
      ),
      'port-range-end': v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
          v.metadata({ examples: [81] }),
        ),
      ),
    }),
  ]),
  v.description('HAProxy frontend bind configuration'),
)

export type Bind = v.InferOutput<typeof BindSchema>

export const BindsSchema = v.pipe(
  v.array(BindSchema),
  v.description('HAProxy frontend binds array (corresponds to bind directives)'),
)

export type Binds = v.InferOutput<typeof BindsSchema>

export const CacheSchema = v.pipe(
  v.object({
    early_hints: v.optional(
      v.nullable(
        v.object({
          mode: v.picklist(['on', 'off', 'only']),
          ratio: v.optional(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(99))),
          ),
        }),
      ),
    ),
    max_age: v.optional(v.pipe(v.number(), v.integer())),
    max_object_size: v.optional(v.pipe(v.number(), v.integer())),
    max_secondary_entries: v.optional(v.pipe(v.number(), v.integer())),
    metadata: v.optional(v.record(v.string(), v.object({}))),
    name: v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/)),
    process_vary: v.optional(v.nullable(v.boolean())),
    total_max_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4095))),
  }),
  v.description('HAPRoxy Cache section'),
)

export type Cache = v.InferOutput<typeof CacheSchema>

export const CachesSchema = v.pipe(v.array(CacheSchema), v.description('HAProxy caches array'))

export type Caches = v.InferOutput<typeof CachesSchema>

export const CaptureSchema = v.object({
  length: v.pipe(v.number(), v.integer()),
  metadata: v.optional(v.record(v.string(), v.object({}))),
  type: v.picklist(['request', 'response']),
})

export type Capture = v.InferOutput<typeof CaptureSchema>

export const CapturesSchema = v.array(CaptureSchema)

export type Captures = v.InferOutput<typeof CapturesSchema>

export const ConsulSchema = v.pipe(
  v.strictObject({
    address: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
    defaults: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Name of the defaults section to be used in backends created by this service',
        ),
      ),
    ),
    description: v.optional(v.string()),
    enabled: v.boolean(),
    health_check_policy: v.pipe(
      v.optional(v.picklist(['none', 'any', 'all', 'min']), 'none'),
      v.description(
        "Defines the health check conditions required for each node to be considered valid for the service.\n  none: all nodes are considered valid\n  any: a node is considered valid if any one health check is 'passing'\n  all: a node is considered valid if all health checks are 'passing'\n  min: a node is considered valid if the number of 'passing' checks is greater or equal to the 'health_check_policy_min' value.\n    If the node has less health checks configured then 'health_check_policy_min' it is considered invalid.",
      ),
    ),
    health_check_policy_min: v.optional(v.pipe(v.number(), v.integer())),
    id: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        v.description('Auto generated ID.'),
      ),
    ),
    mode: v.optional(v.picklist(['http', 'https']), 'http'),
    name: v.optional(v.string()),
    namespace: v.optional(v.string()),
    port: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
    retry_timeout: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('Duration in seconds in-between data pulling requests to the consul server'),
    ),
    server_slots_base: v.optional(v.pipe(v.number(), v.integer()), 10),
    server_slots_growth_increment: v.optional(v.pipe(v.number(), v.integer())),
    server_slots_growth_type: v.optional(v.picklist(['linear', 'exponential']), 'exponential'),
    service_allowlist: v.optional(v.array(v.pipe(v.string(), v.regex(/^[^\s]+$/)))),
    service_denylist: v.optional(v.array(v.pipe(v.string(), v.regex(/^[^\s]+$/)))),
    service_name_regexp: v.optional(
      v.pipe(v.string(), v.description('Regular expression used to filter services by name.')),
    ),
    token: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
  }),
  v.description('Consul server configuration'),
  v.metadata({
    examples: [{ address: '127.0.0.1', enabled: true, id: '0', port: 90, retry_timeout: 10 }],
  }),
)

export type Consul = v.InferOutput<typeof ConsulSchema>

export const ConsulsSchema = v.pipe(v.array(ConsulSchema), v.description('Consuls array'))

export type Consuls = v.InferOutput<typeof ConsulsSchema>

export const CrtLoadSchema = v.pipe(
  v.object({
    acme: v.optional(v.pipe(v.string(), v.description('ACME section name to use'))),
    alias: v.optional(v.pipe(v.string(), v.description('Certificate alias'))),
    bits: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'Number of bits used with generate-dummy and the RSA key type (default 2048)',
        ),
      ),
    ),
    certificate: v.pipe(v.string(), v.description('Certificate filename')),
    curves: v.optional(
      v.pipe(
        v.string(),
        v.description('Curves used with generate-dummy and the ECDSA key type (default P-384)'),
      ),
    ),
    domains: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('List of domains used to generate the certificate with ACME'),
      ),
    ),
    generate_dummy: v.optional(
      v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description(
          'Generate a private key and self-signed certificate at configuration parsing time (default disabled)',
        ),
      ),
    ),
    ips: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('List of IP addresses included as IP SANs in the ACME certificate'),
      ),
    ),
    issuer: v.optional(v.pipe(v.string(), v.description('OCSP issuer filename'))),
    jwt: v.optional(
      v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description(
          'Allow this certificate to be used for JWT validation or decryption (default disabled)',
        ),
      ),
    ),
    key: v.optional(v.pipe(v.string(), v.description('Private key filename'))),
    keytype: v.optional(
      v.pipe(
        v.picklist(['RSA', 'ECDSA']),
        v.description('Private key type used with generate-dummy (default RSA)'),
      ),
    ),
    metadata: v.optional(v.record(v.string(), v.object({}))),
    ocsp: v.optional(v.pipe(v.string(), v.description('OCSP response filename'))),
    ocsp_update: v.optional(
      v.pipe(v.picklist(['enabled', 'disabled']), v.description('Automatic OCSP response update')),
    ),
    sctl: v.optional(
      v.pipe(v.string(), v.description('Signed Certificate Timestamp List filename')),
    ),
  }),
  v.description('Loads a certificate from a store with options'),
)

export type CrtLoad = v.InferOutput<typeof CrtLoadSchema>

export const CrtLoadsSchema = v.pipe(
  v.array(CrtLoadSchema),
  v.description('List of certificates to load from a Certificate Store'),
)

export type CrtLoads = v.InferOutput<typeof CrtLoadsSchema>

export const CrtStoreBaseSchema = v.pipe(
  v.strictObject({
    crt_base: v.optional(
      v.pipe(v.string(), v.description('Default directory to fetch SSL certificates from')),
    ),
    key_base: v.optional(
      v.pipe(v.string(), v.description('Default directory to fetch SSL private keys from')),
    ),
    metadata: v.optional(v.record(v.string(), v.object({}))),
    name: v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_]+$/)),
  }),
  v.description('Storage mechanism to load and store certificates used in the configuration'),
)

export type CrtStoreBase = v.InferOutput<typeof CrtStoreBaseSchema>

export const CrtStoreSchema = v.pipe(
  v.intersect([
    CrtStoreBaseSchema,
    v.partial(v.object({ crt_loads: v.record(v.string(), CrtLoadSchema) })),
  ]),
  v.description('Storage mechanism to load and store certificates used in the configuration'),
)

export type CrtStore = v.InferOutput<typeof CrtStoreSchema>

export const CrtStoresSchema = v.pipe(
  v.array(CrtStoreSchema),
  v.description('List of Certificate Stores'),
)

export type CrtStores = v.InferOutput<typeof CrtStoresSchema>

export const DebugOptionsSchema = v.partial(
  v.object({
    anonkey: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295))),
    counters: v.picklist(['enabled', 'disabled']),
    quick_exit: v.boolean(),
    quiet: v.boolean(),
    stress_level: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9))),
    zero_warning: v.boolean(),
  }),
)

export type DebugOptions = v.InferOutput<typeof DebugOptionsSchema>

export const DefaultBindSchema = v.pipe(
  v.intersect([
    BindParamsSchema,
    v.partial(
      v.object({
        metadata: v.record(v.string(), v.object({})),
        name: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
      }),
    ),
  ]),
  v.description('HAProxy default bind configuration'),
)

export type DefaultBind = v.InferOutput<typeof DefaultBindSchema>

export const MonitorUriSchema = v.string()

export type MonitorUri = v.InferOutput<typeof MonitorUriSchema>

export const DefaultsBaseSchema = v.pipe(
  v.strictObject({
    abortonclose: v.optional(v.picklist(['enabled', 'disabled'])),
    accept_invalid_http_request: v.optional(v.picklist(['enabled', 'disabled'])),
    accept_invalid_http_response: v.optional(v.picklist(['enabled', 'disabled'])),
    accept_unsafe_violations_in_http_request: v.optional(v.picklist(['enabled', 'disabled'])),
    accept_unsafe_violations_in_http_response: v.optional(v.picklist(['enabled', 'disabled'])),
    adv_check: v.optional(
      v.picklist([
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
    allbackups: v.optional(v.picklist(['enabled', 'disabled'])),
    backlog: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    balance: v.optional(BalanceSchema),
    check_timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    checkcache: v.optional(v.picklist(['enabled', 'disabled'])),
    clflog: v.optional(v.boolean()),
    client_fin_timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    client_hs_timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    client_timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    clitcpka: v.optional(v.picklist(['enabled', 'disabled'])),
    clitcpka_cnt: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    clitcpka_idle: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    clitcpka_intvl: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    compression: v.optional(CompressionSchema),
    connect_timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    contstats: v.optional(v.literal('enabled')),
    cookie: v.optional(CookieSchema),
    default_backend: v.optional(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
    default_server: v.optional(DefaultServerSchema),
    disable_h2_upgrade: v.optional(v.picklist(['enabled', 'disabled'])),
    disabled: v.optional(v.boolean()),
    dontlog_normal: v.optional(v.picklist(['enabled', 'disabled'])),
    dontlognull: v.optional(v.picklist(['enabled', 'disabled'])),
    dynamic_cookie_key: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    email_alert: v.optional(EmailAlertSchema),
    enabled: v.optional(v.boolean()),
    error_files: v.optional(v.array(ErrorfileSchema)),
    error_log_format: v.optional(v.string()),
    errorfiles_from_http_errors: v.optional(v.array(ErrorfilesSchema)),
    errorloc302: v.optional(ErrorlocSchema),
    errorloc303: v.optional(ErrorlocSchema),
    external_check: v.optional(v.picklist(['enabled', 'disabled'])),
    external_check_command: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    external_check_path: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    forwarded: v.optional(ForwardedSchema),
    forwardfor: v.optional(ForwardforSchema),
    from: v.optional(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
    fullconn: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    h1_case_adjust_bogus_client: v.optional(v.picklist(['enabled', 'disabled'])),
    h1_case_adjust_bogus_server: v.optional(v.picklist(['enabled', 'disabled'])),
    hash_balance_factor: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    hash_preserve_affinity: v.optional(v.picklist(['always', 'maxconn', 'maxqueue'])),
    hash_type: v.optional(HashTypeSchema),
    'http-buffer-request': v.optional(v.picklist(['enabled', 'disabled'])),
    'http-drop-request-trailers': v.optional(v.picklist(['enabled', 'disabled'])),
    'http-drop-response-trailers': v.optional(v.picklist(['enabled', 'disabled'])),
    http_connection_mode: v.optional(
      v.picklist(['httpclose', 'http-server-close', 'http-keep-alive']),
    ),
    http_ignore_probes: v.optional(v.picklist(['enabled', 'disabled'])),
    http_keep_alive_timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    http_no_delay: v.optional(v.picklist(['enabled', 'disabled'])),
    http_pretend_keepalive: v.optional(v.picklist(['enabled', 'disabled'])),
    http_request_timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    http_restrict_req_hdr_names: v.optional(v.picklist(['preserve', 'delete', 'reject'])),
    http_reuse: v.optional(v.picklist(['aggressive', 'always', 'never', 'safe'])),
    http_send_name_header: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Add the server name to a request')),
    ),
    http_use_proxy_header: v.optional(v.picklist(['enabled', 'disabled'])),
    httpchk_params: v.optional(HttpchkParamsSchema),
    httplog: v.optional(v.boolean()),
    httpslog: v.optional(v.picklist(['enabled', 'disabled'])),
    idle_close_on_response: v.optional(v.picklist(['enabled', 'disabled'])),
    independent_streams: v.optional(v.picklist(['enabled', 'disabled'])),
    load_server_state_from_file: v.optional(v.picklist(['global', 'local', 'none'])),
    log_format: v.optional(v.string()),
    log_format_sd: v.optional(v.string()),
    log_health_checks: v.optional(v.picklist(['enabled', 'disabled'])),
    log_separate_errors: v.optional(v.picklist(['enabled', 'disabled'])),
    log_steps: v.optional(
      v.array(v.picklist(['accept', 'request', 'connect', 'response', 'close', 'error', 'any'])),
    ),
    log_tag: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    logasap: v.optional(v.picklist(['enabled', 'disabled'])),
    max_keep_alive_queue: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Maximum server queue size for maintaining keep-alive connections'),
      ),
    ),
    max_session_srv_conns: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    maxconn: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    metadata: v.optional(v.record(v.string(), v.object({}))),
    mode: v.optional(v.picklist(['tcp', 'http', 'log'])),
    monitor_uri: v.optional(MonitorUriSchema),
    mysql_check_params: v.optional(MysqlCheckParamsSchema),
    name: v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/)),
    nolinger: v.optional(v.picklist(['enabled', 'disabled'])),
    originalto: v.optional(OriginaltoSchema),
    persist: v.optional(v.picklist(['enabled', 'disabled'])),
    persist_rule: v.optional(PersistRuleSchema),
    pgsql_check_params: v.optional(PgsqlCheckParamsSchema),
    prefer_last_server: v.optional(v.picklist(['enabled', 'disabled'])),
    queue_timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    rate_limit_sessions: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295))),
    ),
    redispatch: v.optional(RedispatchSchema),
    retries: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    retry_on: v.optional(
      v.pipe(
        v.string(),
        v.description('Specify when to attempt to automatically retry a failed request'),
      ),
    ),
    server_fin_timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    server_timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    smtpchk_params: v.optional(SmtpchkParamsSchema),
    socket_stats: v.optional(v.picklist(['enabled', 'disabled'])),
    source: v.optional(SourceSchema),
    splice_auto: v.optional(v.picklist(['enabled', 'disabled'])),
    splice_request: v.optional(v.picklist(['enabled', 'disabled'])),
    splice_response: v.optional(v.picklist(['enabled', 'disabled'])),
    spop_check: v.optional(v.picklist(['enabled', 'disabled'])),
    srvtcpka: v.optional(v.picklist(['enabled', 'disabled'])),
    srvtcpka_cnt: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    srvtcpka_idle: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    srvtcpka_intvl: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    stats_options: v.optional(StatsOptionsSchema),
    tarpit_timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    tcp_clflog: v.optional(v.boolean()),
    tcp_smart_accept: v.optional(v.picklist(['enabled', 'disabled'])),
    tcp_smart_connect: v.optional(v.picklist(['enabled', 'disabled'])),
    tcpka: v.optional(v.picklist(['enabled', 'disabled'])),
    tcplog: v.optional(v.boolean()),
    transparent: v.optional(v.picklist(['enabled', 'disabled'])),
    tunnel_timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    unique_id_format: v.optional(v.string()),
    unique_id_header: v.optional(v.string()),
    use_small_buffers: v.optional(UseSmallBuffersSchema),
  }),
  v.description('HAProxy defaults configuration'),
)

export type DefaultsBase = v.InferOutput<typeof DefaultsBaseSchema>

export const QuicInitialRuleSchema = v.pipe(
  v.strictObject({
    cond: v.optional(v.picklist(['if', 'unless'])),
    cond_test: v.optional(v.string()),
    log_profile: v.optional(v.string()),
    loggers: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
        v.description(
          'Names of the loggers sections to log to instead of the loggers of the proxy.',
        ),
      ),
    ),
    metadata: v.optional(v.record(v.string(), v.object({}))),
    type: v.picklist(['reject', 'accept', 'send-retry', 'dgram-drop', 'do-log']),
  }),
  v.description('QUIC Initial configuration'),
  v.metadata({ examples: [{ type: 'reject' }] }),
)

export type QuicInitialRule = v.InferOutput<typeof QuicInitialRuleSchema>

export const QuicInitialRulesSchema = v.array(QuicInitialRuleSchema)

export type QuicInitialRules = v.InferOutput<typeof QuicInitialRulesSchema>

export const DefaultsSchema = v.pipe(
  v.intersect([
    DefaultsBaseSchema,
    v.partial(
      v.object({
        acl_list: AclsSchema,
        filter_config_list: FilterConfigsSchema,
        filter_rule_list: FilterRulesSchema,
        filter_sequence_list: FilterSequencesSchema,
        http_after_response_rule_list: HttpAfterResponseRulesSchema,
        http_check_list: HttpChecksSchema,
        http_error_rule_list: HttpErrorRulesSchema,
        http_request_rule_list: HttpRequestRulesSchema,
        http_response_rule_list: HttpResponseRulesSchema,
        log_target_list: LogTargetsSchema,
        quic_initial_rule_list: QuicInitialRulesSchema,
        tcp_check_rule_list: TcpChecksSchema,
        tcp_request_rule_list: TcpRequestRulesSchema,
        tcp_response_rule_list: TcpResponseRulesSchema,
      }),
    ),
  ]),
  v.description('Defaults with all its children resources'),
)

export type Defaults = v.InferOutput<typeof DefaultsSchema>

export const DefaultsSectionsSchema = v.pipe(
  v.array(DefaultsSchema),
  v.description('HAProxy defaults sections array'),
)

export type DefaultsSections = v.InferOutput<typeof DefaultsSectionsSchema>

export const DeviceAtlasOptionsSchema = v.partial(
  v.object({
    json_file: v.string(),
    log_level: v.string(),
    properties_cookie: v.string(),
    separator: v.string(),
  }),
)

export type DeviceAtlasOptions = v.InferOutput<typeof DeviceAtlasOptionsSchema>

export const DgramBindSchema = v.pipe(
  v.object({
    address: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
    interface: v.optional(v.string()),
    metadata: v.optional(v.record(v.string(), v.object({}))),
    name: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
    namespace: v.optional(v.string()),
    port: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)))),
    'port-range-end': v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
    ),
    transparent: v.optional(v.boolean()),
  }),
  v.description('HAProxy log forward dgram bind configuration'),
)

export type DgramBind = v.InferOutput<typeof DgramBindSchema>

export const DgramBindsSchema = v.pipe(
  v.array(DgramBindSchema),
  v.description('HAProxy dgram bind array'),
)

export type DgramBinds = v.InferOutput<typeof DgramBindsSchema>

export const EmailAlertsSchema = v.pipe(
  v.array(EmailAlertSchema),
  v.description('Email Alerts array (corresponds to email-alert directives)'),
)

export type EmailAlerts = v.InferOutput<typeof EmailAlertsSchema>

export const EndpointSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('Endpoint description')),
      title: v.pipe(v.string(), v.description('Endpoint title')),
      url: v.pipe(v.string(), v.description('Path to the endpoint')),
    }),
  ),
  v.description('Endpoint definition'),
)

export type Endpoint = v.InferOutput<typeof EndpointSchema>

export const EndpointsSchema = v.pipe(
  v.array(EndpointSchema),
  v.description('Collection of endpoints'),
)

export type Endpoints = v.InferOutput<typeof EndpointsSchema>

export const EnvironmentOptionsSchema = v.partial(
  v.object({
    presetenv: v.array(v.object({ name: v.string(), value: v.string() })),
    resetenv: v.pipe(
      v.string(),
      v.description('Remove all environment variables except the ones specified'),
    ),
    setenv: v.array(v.object({ name: v.string(), value: v.string() })),
    unsetenv: v.pipe(
      v.string(),
      v.description('Removes environment variables specified in arguments'),
    ),
  }),
)

export type EnvironmentOptions = v.InferOutput<typeof EnvironmentOptionsSchema>

export const ErrorSchema = v.pipe(
  v.pipe(
    v.looseObject({
      code: v.nullable(v.pipe(v.number(), v.integer())),
      message: v.nullable(v.string()),
    }),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['code', 'message'].includes(key) || v.safeParse(v.string(), value).success,
      ),
    ),
  ),
  v.description('API Error'),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const FcgiLogStderrSchema = v.pipe(
  v.partial(
    v.object({
      address: v.string(),
      facility: v.string(),
      format: v.string(),
      global: v.boolean(),
      len: v.pipe(v.number(), v.integer()),
      level: v.string(),
      minlevel: v.string(),
      sample: v.object({ ranges: v.string(), size: v.pipe(v.number(), v.integer()) }),
    }),
  ),
  v.description(
    'Enables logging of STDERR messages that the FastCGI application reports.\nIt is an optional setting. By default, HAProxy Enterprise ignores STDERR messages.',
  ),
)

export type FcgiLogStderr = v.InferOutput<typeof FcgiLogStderrSchema>

export const FcgiPassHeaderSchema = v.pipe(
  v.partial(
    v.object({ cond: v.picklist(['if', 'unless']), cond_test: v.string(), name: v.string() }),
  ),
  v.description(
    'Specifies the name of a request header to pass to the FastCGI application.\nOptionally, you can follow it with an ACL-based condition, in which case the FastCGI application evaluates it only if the condition is true.\nMost request headers are already available to the FastCGI application with the prefix "HTTP".\nThus, you only need this directive to pass headers that are purposefully omitted.\nCurrently, the headers "Authorization", "Proxy-Authorization", and hop-by-hop headers are omitted.\nNote that the headers "Content-type" and "Content-length" never pass to the FastCGI application because they are already converted into parameters.',
  ),
)

export type FcgiPassHeader = v.InferOutput<typeof FcgiPassHeaderSchema>

export const FcgiSetParamSchema = v.pipe(
  v.partial(
    v.object({
      cond: v.picklist(['if', 'unless']),
      cond_test: v.string(),
      format: v.string(),
      name: v.string(),
    }),
  ),
  v.description(
    'Sets a FastCGI parameter to pass to this application.\nIts value, defined by <format> can take a formatted string, the same as the log directive.\nOptionally, you can follow it with an ACL-based condition, in which case the FastCGI application evaluates it only if the condition is true.',
  ),
)

export type FcgiSetParam = v.InferOutput<typeof FcgiSetParamSchema>

export const FcgiAppBaseSchema = v.pipe(
  v.object({
    docroot: v.pipe(
      v.string(),
      v.description(
        'Defines the document root on the remote host. The parameter serves to build the default value of FastCGI parameters SCRIPT_FILENAME and PATH_TRANSLATED. It is a mandatory setting.',
      ),
    ),
    get_values: v.optional(
      v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description(
          'Enables or disables the retrieval of variables related to connection management.',
        ),
      ),
    ),
    index: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Defines the script name to append after a URI that ends with a slash ("/") to set the default value for the FastCGI parameter SCRIPT_NAME. It is an optional setting.',
        ),
      ),
    ),
    keep_conn: v.optional(
      v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description(
          'Tells the FastCGI application whether or not to keep the connection open after it sends a response. If disabled, the FastCGI application closes the connection after responding to this request.',
        ),
      ),
    ),
    log_stderrs: v.optional(v.array(FcgiLogStderrSchema)),
    max_reqs: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
      v.description(
        'Defines the maximum number of concurrent requests this application can accept. If the FastCGI application retrieves the variable FCGI_MAX_REQS during connection establishment, it can override this option. Furthermore, if the application does not do multiplexing, it will ignore this option.',
      ),
    ),
    metadata: v.optional(v.record(v.string(), v.object({}))),
    mpxs_conns: v.optional(
      v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description(
          'Enables or disables the support of connection multiplexing. If the FastCGI application retrieves the variable FCGI_MPXS_CONNS during connection establishment, it can override this option.',
        ),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.regex(/^[^\s]+$/)),
      v.description('Declares a FastCGI application'),
    ),
    pass_headers: v.optional(v.array(FcgiPassHeaderSchema)),
    path_info: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Defines a regular expression to extract the script-name and the path-info from the URI.\nThus, <regex> must have two captures: the first to capture the script name, and the second to capture the path- info.\nIf not defined, it does not perform matching on the URI, and does not fill the FastCGI parameters PATH_INFO and PATH_TRANSLATED.',
        ),
      ),
    ),
    set_params: v.optional(v.array(FcgiSetParamSchema)),
  }),
  v.description('HAProxy FastCGI application configuration'),
)

export type FcgiAppBase = v.InferOutput<typeof FcgiAppBaseSchema>

export const FcgiAppSchema = v.pipe(
  v.intersect([FcgiAppBaseSchema, v.partial(v.object({ acl_list: AclsSchema }))]),
  v.description('App with all its children resources'),
)

export type FcgiApp = v.InferOutput<typeof FcgiAppSchema>

export const FcgiAppsSchema = v.array(FcgiAppSchema)

export type FcgiApps = v.InferOutput<typeof FcgiAppsSchema>

export const FiftyOneDegreesOptionsSchema = v.partial(
  v.object({
    cache_size: v.pipe(v.number(), v.integer()),
    data_file: v.string(),
    property_name_list: v.string(),
    property_separator: v.string(),
  }),
)

export type FiftyOneDegreesOptions = v.InferOutput<typeof FiftyOneDegreesOptionsSchema>

export const ForceBeSwitchSchema = v.pipe(
  v.object({
    cond: v.picklist(['if', 'unless']),
    cond_test: v.string(),
    metadata: v.optional(v.record(v.string(), v.object({}))),
  }),
  v.description(
    'Allow content switching to select a backend instance even if it is\ndisabled or unpublished. May appear multiple times on a frontend.\n',
  ),
)

export type ForceBeSwitch = v.InferOutput<typeof ForceBeSwitchSchema>

export const ForceBeSwitchesSchema = v.array(ForceBeSwitchSchema)

export type ForceBeSwitches = v.InferOutput<typeof ForceBeSwitchesSchema>

export const MonitorFailSchema = v.object({
  cond: v.picklist(['if', 'unless']),
  cond_test: v.string(),
})

export type MonitorFail = v.InferOutput<typeof MonitorFailSchema>

export const FrontendBaseSchema = v.pipe(
  v.strictObject({
    abortonclose: v.optional(v.picklist(['enabled', 'disabled'])),
    accept_invalid_http_request: v.optional(v.picklist(['enabled', 'disabled'])),
    accept_unsafe_violations_in_http_request: v.optional(v.picklist(['enabled', 'disabled'])),
    backlog: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    clflog: v.optional(v.boolean()),
    client_fin_timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    client_hs_timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    client_timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    clitcpka: v.optional(v.picklist(['enabled', 'disabled'])),
    clitcpka_cnt: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    clitcpka_idle: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    clitcpka_intvl: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    compression: v.optional(CompressionSchema),
    contstats: v.optional(v.literal('enabled')),
    default_backend: v.optional(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
    description: v.optional(v.string()),
    disable_h2_upgrade: v.optional(v.picklist(['enabled', 'disabled'])),
    disabled: v.optional(v.boolean()),
    dontlog_normal: v.optional(v.picklist(['enabled', 'disabled'])),
    dontlognull: v.optional(v.picklist(['enabled', 'disabled'])),
    email_alert: v.optional(EmailAlertSchema),
    enabled: v.optional(v.boolean()),
    error_files: v.optional(v.array(ErrorfileSchema)),
    error_log_format: v.optional(v.string()),
    errorfiles_from_http_errors: v.optional(v.array(ErrorfilesSchema)),
    errorloc302: v.optional(ErrorlocSchema),
    errorloc303: v.optional(ErrorlocSchema),
    forwarded: v.optional(ForwardedSchema),
    forwardfor: v.optional(ForwardforSchema),
    from: v.optional(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
    guid: v.optional(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/))),
    h1_case_adjust_bogus_client: v.optional(v.picklist(['enabled', 'disabled'])),
    'http-buffer-request': v.optional(v.picklist(['enabled', 'disabled'])),
    'http-drop-response-trailers': v.optional(v.picklist(['enabled', 'disabled'])),
    http_connection_mode: v.optional(
      v.picklist(['httpclose', 'http-server-close', 'http-keep-alive']),
    ),
    http_ignore_probes: v.optional(v.picklist(['enabled', 'disabled'])),
    http_keep_alive_timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    http_no_delay: v.optional(v.picklist(['enabled', 'disabled'])),
    http_request_timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    http_restrict_req_hdr_names: v.optional(v.picklist(['preserve', 'delete', 'reject'])),
    http_use_proxy_header: v.optional(v.picklist(['enabled', 'disabled'])),
    httplog: v.optional(v.boolean()),
    httpslog: v.optional(v.picklist(['enabled', 'disabled'])),
    id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    idle_close_on_response: v.optional(v.picklist(['enabled', 'disabled'])),
    independent_streams: v.optional(v.picklist(['enabled', 'disabled'])),
    log_format: v.optional(v.string()),
    log_format_sd: v.optional(v.string()),
    log_separate_errors: v.optional(v.picklist(['enabled', 'disabled'])),
    log_steps: v.optional(
      v.array(v.picklist(['accept', 'request', 'connect', 'response', 'close', 'error', 'any'])),
    ),
    log_tag: v.optional(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:${}"]+$/))),
    logasap: v.optional(v.picklist(['enabled', 'disabled'])),
    max_session_srv_conns: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    maxconn: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    metadata: v.optional(v.record(v.string(), v.object({}))),
    mode: v.optional(v.picklist(['http', 'tcp'])),
    monitor_fail: v.optional(MonitorFailSchema),
    monitor_uri: v.optional(MonitorUriSchema),
    name: v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/)),
    nolinger: v.optional(v.picklist(['enabled', 'disabled'])),
    originalto: v.optional(OriginaltoSchema),
    rate_limit_sessions: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295))),
    ),
    socket_stats: v.optional(v.picklist(['enabled', 'disabled'])),
    splice_auto: v.optional(v.picklist(['enabled', 'disabled'])),
    splice_request: v.optional(v.picklist(['enabled', 'disabled'])),
    splice_response: v.optional(v.picklist(['enabled', 'disabled'])),
    stats_options: v.optional(StatsOptionsSchema),
    stick_table: v.optional(ConfigStickTableSchema),
    tarpit_timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    tcp_clflog: v.optional(v.boolean()),
    tcp_smart_accept: v.optional(v.picklist(['enabled', 'disabled'])),
    tcpka: v.optional(v.picklist(['enabled', 'disabled'])),
    tcplog: v.optional(v.boolean()),
    unique_id_format: v.optional(v.string()),
    unique_id_header: v.optional(v.string()),
  }),
  v.description('HAProxy frontend configuration'),
  v.metadata({
    examples: [
      {
        default_backend: 'test_backend',
        http_connection_mode: 'http-keep-alive',
        maxconn: 2000,
        mode: 'http',
        name: 'test_frontend',
      },
    ],
  }),
)

export type FrontendBase = v.InferOutput<typeof FrontendBaseSchema>

export const SslFrontUseSchema = v.pipe(
  v.object({
    allow_0rtt: v.optional(v.boolean()),
    alpn: v.optional(v.string()),
    ca_file: v.optional(v.string()),
    certificate: v.pipe(
      v.pipe(v.string(), v.regex(/^[^\s]+$/)),
      v.description('Certificate filename'),
    ),
    ciphers: v.optional(v.string()),
    ciphersuites: v.optional(v.string()),
    client_sigalgs: v.optional(v.string()),
    crl_file: v.optional(v.string()),
    curves: v.optional(v.string()),
    ecdhe: v.optional(v.string()),
    issuer: v.optional(v.pipe(v.string(), v.description('OCSP issuer filename'))),
    key: v.optional(v.pipe(v.string(), v.description('Private key filename'))),
    metadata: v.optional(v.record(v.string(), v.object({}))),
    no_alpn: v.optional(v.boolean()),
    no_ca_names: v.optional(v.boolean()),
    npn: v.optional(v.string()),
    ocsp: v.optional(v.pipe(v.string(), v.description('OCSP response filename'))),
    ocsp_update: v.optional(
      v.pipe(v.picklist(['enabled', 'disabled']), v.description('Automatic OCSP response update')),
    ),
    sctl: v.optional(
      v.pipe(v.string(), v.description('Signed Certificate Timestamp List filename')),
    ),
    sigalgs: v.optional(v.string()),
    ssl_max_ver: v.optional(v.picklist(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3'])),
    ssl_min_ver: v.optional(v.picklist(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3'])),
    verify: v.optional(v.picklist(['none', 'optional', 'required'])),
  }),
  v.description('Assign a certificate to the current frontend'),
)

export type SslFrontUse = v.InferOutput<typeof SslFrontUseSchema>

export const SslFrontUsesSchema = v.array(SslFrontUseSchema)

export type SslFrontUses = v.InferOutput<typeof SslFrontUsesSchema>

export const FrontendSchema = v.pipe(
  v.intersect([
    FrontendBaseSchema,
    v.partial(
      v.object({
        acl_list: AclsSchema,
        backend_switching_rule_list: BackendSwitchingRulesSchema,
        binds: v.record(v.string(), BindSchema),
        capture_list: CapturesSchema,
        filter_config_list: FilterConfigsSchema,
        filter_list: FiltersSchema,
        filter_rule_list: FilterRulesSchema,
        filter_sequence_list: FilterSequencesSchema,
        force_be_switch_list: ForceBeSwitchesSchema,
        http_after_response_rule_list: HttpAfterResponseRulesSchema,
        http_error_rule_list: HttpErrorRulesSchema,
        http_request_rule_list: HttpRequestRulesSchema,
        http_response_rule_list: HttpResponseRulesSchema,
        log_target_list: LogTargetsSchema,
        quic_initial_rule_list: QuicInitialRulesSchema,
        ssl_front_use_list: SslFrontUsesSchema,
        tcp_request_rule_list: TcpRequestRulesSchema,
      }),
    ),
  ]),
  v.description('Frontend with all its children resources'),
)

export type Frontend = v.InferOutput<typeof FrontendSchema>

export const FrontendsSchema = v.pipe(
  v.array(FrontendSchema),
  v.description('HAProxy frontends array'),
)

export type Frontends = v.InferOutput<typeof FrontendsSchema>

export const GeneralFileSchema = v.pipe(
  v.partial(
    v.object({
      description: v.string(),
      file: v.string(),
      id: v.string(),
      size: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('File size in bytes.'),
      ),
      storage_name: v.string(),
    }),
  ),
  v.description('General use file'),
)

export type GeneralFile = v.InferOutput<typeof GeneralFileSchema>

export const GeneralFilesSchema = v.pipe(
  v.array(GeneralFileSchema),
  v.description('Array of general use files'),
)

export type GeneralFiles = v.InferOutput<typeof GeneralFilesSchema>

export const HttpClientOptionsSchema = v.partial(
  v.object({
    resolvers_disabled: v.picklist(['enabled', 'disabled']),
    resolvers_id: v.string(),
    resolvers_prefer: v.picklist(['ipv4', 'ipv6']),
    retries: v.pipe(v.number(), v.integer()),
    ssl_ca_file: v.string(),
    ssl_verify: v.nullable(v.picklist(['', 'none', 'required'])),
    timeout_connect: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
  }),
)

export type HttpClientOptions = v.InferOutput<typeof HttpClientOptionsSchema>

export const HttpCodesSchema = v.object({
  value: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9 +\-,]+$/)),
})

export type HttpCodes = v.InferOutput<typeof HttpCodesSchema>

export const JwtOptionsSchema = v.partial(
  v.object({
    allow_none_alg: v.pipe(
      v.boolean(),
      v.description('Allow unsigned JWTs using the none algorithm in the jwt_verify converter.'),
    ),
    decrypt_alg_list: v.pipe(
      v.string(),
      v.description(
        'Colon-separated list of allowed JWT decryption algorithms; supports ALL and exclusions prefixed with !.',
      ),
    ),
    decrypt_enc_list: v.pipe(
      v.string(),
      v.description(
        'Colon-separated list of allowed JWT encryption algorithms; supports ALL and exclusions prefixed with !.',
      ),
    ),
  }),
)

export type JwtOptions = v.InferOutput<typeof JwtOptionsSchema>

export const LuaOptionsSchema = v.partial(
  v.object({
    load_per_thread: v.string(),
    loads: v.array(v.object({ file: v.pipe(v.string(), v.regex(/^[^\s]+$/)) })),
    prepend_path: v.array(
      v.object({
        path: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        type: v.optional(v.picklist(['path', 'cpath'])),
      }),
    ),
  }),
)

export type LuaOptions = v.InferOutput<typeof LuaOptionsSchema>

export const OcspUpdateOptionsSchema = v.object({
  disable: v.optional(v.nullable(v.boolean()), false),
  httpproxy: v.optional(
    v.partial(
      v.object({
        address: v.pipe(
          v.pipe(v.string(), v.regex(/^[^\s]+$/)),
          v.metadata({ examples: ['127.0.0.1'] }),
        ),
        port: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
          v.metadata({ examples: [80] }),
        ),
      }),
    ),
  ),
  maxdelay: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Sets the maximum interval between two automatic updates of the same OCSP response.This time is expressed in seconds',
      ),
    ),
  ),
  mindelay: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Sets the minimum interval between two automatic updates of the same OCSP response. This time is expressed in seconds',
      ),
    ),
  ),
  mode: v.optional(v.picklist(['enabled', 'disabled'])),
})

export type OcspUpdateOptions = v.InferOutput<typeof OcspUpdateOptionsSchema>

export const PerformanceOptionsSchema = v.partial(
  v.object({
    busy_polling: v.boolean(),
    fd_hard_limit: v.nullable(v.pipe(v.number(), v.integer())),
    max_spread_checks: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
    maxcompcpuusage: v.pipe(v.number(), v.integer()),
    maxcomprate: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum per-process input compression rate'),
    ),
    maxconn: v.pipe(v.number(), v.integer()),
    maxconnrate: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum per-process number of concurrent connections'),
    ),
    maxpipes: v.pipe(v.number(), v.integer()),
    maxsessrate: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum per-process number of sessions per second'),
    ),
    maxzlibmem: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum amount of RAM in megabytes per process usable by the zlib'),
    ),
    no_memory_trimming: v.pipe(
      v.boolean(),
      v.description('Disables memory trimming (malloc_trim) on memory shortage or reload'),
    ),
    noepoll: v.pipe(
      v.boolean(),
      v.description('Disable the use of the "epoll" event polling system on Linux'),
    ),
    noevports: v.pipe(
      v.boolean(),
      v.description(
        'Disable the use of the event ports event polling system on SunOS system derived from Solaris 10 and later',
      ),
    ),
    nogetaddrinfo: v.pipe(
      v.boolean(),
      v.description('Disable the use of getaddrinfo for name resolving'),
    ),
    nokqueue: v.pipe(
      v.boolean(),
      v.description('Disable the use of the "kqueue" event polling system on BSD'),
    ),
    noktls: v.pipe(
      v.boolean(),
      v.description(
        'Disables the use of ktls. It is equivalent to the command line argument "-dT"',
      ),
    ),
    nopoll: v.pipe(
      v.boolean(),
      v.description('Disable the use of the "poll" event polling system'),
    ),
    noreuseport: v.boolean(),
    nosplice: v.pipe(
      v.boolean(),
      v.description('Disable the use of kernel tcp splicing between sockets on Linux'),
    ),
    profiling_memory: v.pipe(
      v.picklist(['enabled', 'disabled']),
      v.description('Enable or disables per-function memory profiling'),
    ),
    profiling_tasks: v.pipe(
      v.picklist(['auto', 'enabled', 'disabled']),
      v.description('Enable or disables per-task CPU profiling'),
    ),
    server_state_base: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
    server_state_file: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
    spread_checks: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Add some randomness in the check interval'),
    ),
    thread_hard_limit: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type PerformanceOptions = v.InferOutput<typeof PerformanceOptionsSchema>

export const SslOptionsSchema = v.partial(
  v.object({
    acme_scheduler: v.picklist(['auto', 'off']),
    ca_base: v.string(),
    crt_base: v.string(),
    default_bind_ciphers: v.string(),
    default_bind_ciphersuites: v.string(),
    default_bind_client_sigalgs: v.string(),
    default_bind_curves: v.string(),
    default_bind_options: v.string(),
    default_bind_sigalgs: v.string(),
    default_server_ciphers: v.string(),
    default_server_ciphersuites: v.string(),
    default_server_client_sigalgs: v.string(),
    default_server_curves: v.string(),
    default_server_options: v.string(),
    default_server_sigalgs: v.string(),
    dh_param_file: v.string(),
    engines: v.array(
      v.object({ algorithms: v.optional(v.nullable(v.string())), name: v.string() }),
    ),
    issuers_chain_path: v.string(),
    key_base: v.string(),
    load_extra_del_ext: v.pipe(
      v.boolean(),
      v.description(
        'Remove the certificate file extension before appending the extra file extension (foobar.crt loads foobar.key instead of foobar.crt.key)',
      ),
    ),
    load_extra_files: v.string(),
    maxsslconn: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum per-process number of concurrent SSL connections'),
    ),
    maxsslrate: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum per-process number of SSL sessions per second'),
    ),
    mode_async: v.picklist(['enabled', 'disabled']),
    passphrase_cmd: v.string(),
    propquery: v.string(),
    provider: v.string(),
    provider_path: v.string(),
    security_level: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(5))),
    server_verify: v.picklist(['none', 'required']),
    skip_self_issued_ca: v.boolean(),
  }),
)

export type SslOptions = v.InferOutput<typeof SslOptionsSchema>

export const TuneBufferOptionsSchema = v.partial(
  v.object({
    buffers_limit: v.nullable(v.pipe(v.number(), v.integer())),
    buffers_reserve: v.pipe(v.number(), v.integer(), v.minValue(2)),
    bufsize: v.pipe(v.number(), v.integer()),
    bufsize_large: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Size in bytes of large buffers. By default, support for large buffers is not enabled.',
      ),
    ),
    bufsize_small: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
      v.description('Size of small buffers (for memory-restrained situations)'),
    ),
    pipesize: v.pipe(v.number(), v.integer()),
    rcvbuf_backend: v.nullable(v.pipe(v.number(), v.integer())),
    rcvbuf_client: v.nullable(v.pipe(v.number(), v.integer())),
    rcvbuf_frontend: v.nullable(v.pipe(v.number(), v.integer())),
    rcvbuf_server: v.nullable(v.pipe(v.number(), v.integer())),
    recv_enough: v.pipe(v.number(), v.integer()),
    sndbuf_backend: v.nullable(v.pipe(v.number(), v.integer())),
    sndbuf_client: v.nullable(v.pipe(v.number(), v.integer())),
    sndbuf_frontend: v.nullable(v.pipe(v.number(), v.integer())),
    sndbuf_server: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type TuneBufferOptions = v.InferOutput<typeof TuneBufferOptionsSchema>

export const TuneLuaOptionsSchema = v.partial(
  v.object({
    bool_sample_conversion: v.picklist(['normal', 'pre-3.1-bug']),
    burst_timeout: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
    forced_yield: v.pipe(v.number(), v.integer()),
    log_loggers: v.picklist(['enabled', 'disabled']),
    log_stderr: v.picklist(['auto', 'enabled', 'disabled']),
    maxmem: v.nullable(v.pipe(v.number(), v.integer())),
    openlibs: v.pipe(
      v.string(),
      v.description(
        'Selects which Lua standard libraries are loaded. Accepts "all", "none", or a comma-separated list of: table, io, os, string, math, utf8, package, debug.',
      ),
    ),
    service_timeout: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
    session_timeout: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
    task_timeout: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
  }),
)

export type TuneLuaOptions = v.InferOutput<typeof TuneLuaOptionsSchema>

export const TuneOptionsSchema = v.partial(
  v.object({
    applet_zero_copy_forwarding: v.pipe(
      v.picklist(['enabled', 'disabled']),
      v.description('Enables of disabled the zero-copy forwarding of data for the applets'),
    ),
    cli_max_payload_size: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Maximum size in bytes allowed for the payload passed to a command on the CLI'),
    ),
    comp_maxlevel: v.pipe(v.number(), v.integer()),
    defaults_purge: v.boolean(),
    disable_fast_forward: v.boolean(),
    disable_zero_copy_forwarding: v.boolean(),
    epoll_mask_events: v.array(v.picklist(['err', 'hup', 'rdhup'])),
    events_max_events_at_once: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
    fail_alloc: v.boolean(),
    fd_edge_triggered: v.picklist(['enabled', 'disabled']),
    glitches_kill_cpu_usage: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
    ),
    h1_be_glitches_threshold: v.pipe(v.number(), v.integer(), v.minValue(0)),
    h1_fe_glitches_threshold: v.pipe(v.number(), v.integer(), v.minValue(0)),
    h1_zero_copy_fwd_recv: v.pipe(
      v.picklist(['enabled', 'disabled']),
      v.description('enable or disable the zero-copy receives of data for the HTTP/1 multiplexer'),
    ),
    h1_zero_copy_fwd_send: v.pipe(
      v.picklist(['enabled', 'disabled']),
      v.description('enable or disable the zero-copy sends of data for the HTTP/1 multiplexer'),
    ),
    h2_be_glitches_threshold: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Automatically kill a backend connection past a number of glitches'),
    ),
    h2_be_initial_window_size: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Initial window size for outgoing connections'),
    ),
    h2_be_max_concurrent_streams: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum number of concurrent streams per outgoing connection'),
    ),
    h2_be_max_frames_at_once: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Maximum number of HTTP/2 incoming frames processed at once on a backend connection',
      ),
    ),
    h2_be_rxbuf: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('HTTP/2 receive buffer size for outgoing connections'),
    ),
    h2_fe_glitches_threshold: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Automatically kill a frontend connection past a number of glitches'),
    ),
    h2_fe_initial_window_size: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Initial window size for incoming connections'),
    ),
    h2_fe_max_concurrent_streams: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum number of concurrent streams per incoming connection'),
    ),
    h2_fe_max_frames_at_once: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Maximum number of HTTP/2 incoming frames processed at once on a frontend connection',
      ),
    ),
    h2_fe_max_rst_at_once: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Maximum number of HTTP/2 incoming RST_STREAM frames processed at once on a frontend connection',
      ),
    ),
    h2_fe_max_total_streams: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Maximum number of total streams processed per incoming HTTP/2 connection'),
    ),
    h2_fe_rxbuf: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('HTTP/2 receive buffer size for incoming connections'),
    ),
    h2_header_table_size: v.pipe(v.number(), v.integer(), v.maxValue(65535)),
    h2_initial_window_size: v.nullable(v.pipe(v.number(), v.integer())),
    h2_log_errors: v.pipe(
      v.picklist(['none', 'connection', 'stream']),
      v.description('Level of HTTP/2 demultiplexer errors that will generate a log'),
    ),
    h2_max_concurrent_streams: v.pipe(v.number(), v.integer()),
    h2_max_frame_size: v.pipe(v.number(), v.integer()),
    h2_zero_copy_fwd_send: v.pipe(
      v.picklist(['enabled', 'disabled']),
      v.description('enable or disable the zero-copy sends of data for the HTTP/2 multiplexer'),
    ),
    http_cookielen: v.pipe(v.number(), v.integer()),
    http_logurilen: v.pipe(v.number(), v.integer()),
    http_maxhdr: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767)),
    idle_pool_shared: v.picklist(['enabled', 'disabled', 'full']),
    idletimer: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535))),
    listener_default_shards: v.picklist(['by-process', 'by-thread', 'by-group']),
    listener_multi_queue: v.picklist(['enabled', 'disabled']),
    max_checks_per_thread: v.nullable(v.pipe(v.number(), v.integer())),
    max_rules_at_once: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
    maxaccept: v.pipe(v.number(), v.integer()),
    maxpollevents: v.pipe(v.number(), v.integer()),
    maxrewrite: v.pipe(v.number(), v.integer()),
    memory_hot_size: v.nullable(v.pipe(v.number(), v.integer())),
    notsent_lowat_client: v.nullable(v.pipe(v.number(), v.integer())),
    notsent_lowat_server: v.nullable(v.pipe(v.number(), v.integer())),
    pattern_cache_size: v.nullable(v.pipe(v.number(), v.integer())),
    peers_max_updates_at_once: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum number of stick-table updates at once'),
    ),
    pool_high_fd_ratio: v.pipe(v.number(), v.integer()),
    pool_low_fd_ratio: v.pipe(v.number(), v.integer()),
    pt_zero_copy_forwarding: v.pipe(
      v.picklist(['enabled', 'disabled']),
      v.description(
        'enable or disable the zero-copy forwarding of data for the pass-through multiplexer',
      ),
    ),
    renice_runtime: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-20), v.maxValue(19))),
      v.description('Scheduling priority applied after the configuration parsing'),
    ),
    renice_startup: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-20), v.maxValue(19))),
      v.description('Scheduling priority applied before the rest of the configuration'),
    ),
    ring_queues: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Number of write queues in front of ring buffers'),
    ),
    runqueue_depth: v.pipe(v.number(), v.integer()),
    sched_low_latency: v.picklist(['enabled', 'disabled']),
    stick_counters: v.nullable(v.pipe(v.number(), v.integer())),
    streams_elasticity: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
      v.description(
        'Target ratio of streams per frontend connection relative to the maximum number of concurrent connections',
      ),
    ),
    takeover_other_tg_connections: v.picklist(['none', 'restricted', 'full']),
  }),
)

export type TuneOptions = v.InferOutput<typeof TuneOptionsSchema>

export const TuneQuicOptionsSchema = v.partial(
  v.object({
    be_cc_cubic_min_losses: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
      v.description(
        'Number of lost packets needed for Cubic to consider a loss event on QUIC backend connections',
      ),
    ),
    be_cc_hystart: v.pipe(
      v.picklist(['enabled', 'disabled']),
      v.description('Enables or disables the HyStart++ algorithm on QUIC backend connections'),
    ),
    be_cc_max_frame_loss: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Number of times a single QUIC frame can be marked as lost before a backend connection is closed',
      ),
    ),
    be_cc_max_win_size: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Maximum congestion window size of a QUIC backend connection'),
    ),
    be_cc_reorder_ratio: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100))),
      v.description('Ratio applied to the packet reordering threshold on QUIC backend connections'),
    ),
    be_max_idle_timeout: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
      v.description('QUIC max_idle_timeout transport parameter on the backend side'),
    ),
    be_sec_glitches_threshold: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Automatically kill a QUIC backend connection past a number of glitches'),
    ),
    be_stream_data_ratio: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100))),
      v.description(
        'Limit of the data bytes in flight per stream, as a percentage of the QUIC backend stream rxbuf',
      ),
    ),
    be_stream_max_concurrent: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Maximum number of concurrent bidirectional streams per QUIC backend connection',
      ),
    ),
    be_stream_rxbuf: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Limit of the data bytes in flight over a QUIC backend connection'),
    ),
    be_tx_pacing: v.pipe(
      v.picklist(['enabled', 'disabled']),
      v.description('Enables or disables pacing for QUIC emission on the backend side'),
    ),
    be_tx_udp_gso: v.pipe(
      v.picklist(['enabled', 'disabled']),
      v.description('Enables or disables UDP GSO for QUIC emission on the backend side'),
    ),
    fe_cc_cubic_min_losses: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
      v.description(
        'Number of lost packets needed for Cubic to consider a loss event on QUIC frontend connections',
      ),
    ),
    fe_cc_hystart: v.pipe(
      v.picklist(['enabled', 'disabled']),
      v.description('Enables or disables the HyStart++ algorithm on QUIC frontend connections'),
    ),
    fe_cc_max_frame_loss: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Number of times a single QUIC frame can be marked as lost before a frontend connection is closed',
      ),
    ),
    fe_cc_max_win_size: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Maximum congestion window size of a QUIC frontend connection'),
    ),
    fe_cc_reorder_ratio: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100))),
      v.description(
        'Ratio applied to the packet reordering threshold on QUIC frontend connections',
      ),
    ),
    fe_max_idle_timeout: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
      v.description('QUIC max_idle_timeout transport parameter on the frontend side'),
    ),
    fe_sec_glitches_threshold: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Automatically kill a QUIC frontend connection past a number of glitches'),
    ),
    fe_sec_retry_threshold: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Number of half open connections past which QUIC Retry is enabled on all listeners',
      ),
    ),
    fe_sock_per_conn: v.pipe(
      v.picklist(['default-on', 'force-off']),
      v.description(
        'Whether QUIC frontend connections allocate a dedicated socket or share the listener one',
      ),
    ),
    fe_stream_data_ratio: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100))),
      v.description(
        'Limit of the data bytes in flight per stream, as a percentage of the QUIC frontend stream rxbuf',
      ),
    ),
    fe_stream_max_concurrent: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Maximum number of concurrent bidirectional streams per QUIC frontend connection',
      ),
    ),
    fe_stream_rxbuf: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Limit of the data bytes in flight over a QUIC frontend connection'),
    ),
    fe_tx_pacing: v.pipe(
      v.picklist(['enabled', 'disabled']),
      v.description('Enables or disables pacing for QUIC emission on the frontend side'),
    ),
    fe_tx_udp_gso: v.pipe(
      v.picklist(['enabled', 'disabled']),
      v.description('Enables or disables UDP GSO for QUIC emission on the frontend side'),
    ),
    frontend_max_idle_timeout: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
      v.description(
        'This field is deprecated in favor of fe_max_idle_timeout, which takes precedence when both are set, and will be removed in a future release',
      ),
    ),
    frontend_max_streams_bidi: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'This field is deprecated in favor of fe_stream_max_concurrent, which takes precedence when both are set, and will be removed in a future release',
      ),
    ),
    frontend_max_tx_memory: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'This field is deprecated in favor of mem_tx_max, which takes precedence when both are set, and will be removed in a future release',
      ),
    ),
    frontend_stream_max_total: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Maximum number of requests handled by a single QUIC frontend connection before graceful shutdown',
      ),
    ),
    listen: v.pipe(
      v.picklist(['enabled', 'disabled']),
      v.description(
        'Enables or disables the QUIC listeners, which are still created when disabled but do not receive datagrams',
      ),
    ),
    max_frame_loss: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'This field is deprecated in favor of fe_cc_max_frame_loss, which takes precedence when both are set, and will be removed in a future release',
      ),
    ),
    mem_tx_max: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Maximum amount of memory usable by the QUIC stack for emission'),
    ),
    reorder_ratio: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100))),
      v.description(
        'This field is deprecated in favor of fe_cc_reorder_ratio, which takes precedence when both are set, and will be removed in a future release',
      ),
    ),
    retry_threshold: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'This field is deprecated in favor of fe_sec_retry_threshold, which takes precedence when both are set, and will be removed in a future release',
      ),
    ),
    sec_stateless_reset_rate: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Maximum number of QUIC Stateless Reset packets emitted per second across all threads',
      ),
    ),
    socket_owner: v.pipe(
      v.picklist(['listener', 'connection']),
      v.description(
        'This field is deprecated in favor of fe_sock_per_conn, which takes precedence when both are set, and will be removed in a future release. The value connection maps to default-on and listener to force-off',
      ),
    ),
    zero_copy_fwd_send: v.pipe(
      v.picklist(['enabled', 'disabled']),
      v.description('Enables or disables the zero-copy sends for the QUIC multiplexer'),
    ),
  }),
)

export type TuneQuicOptions = v.InferOutput<typeof TuneQuicOptionsSchema>

export const TuneSslOptionsSchema = v.partial(
  v.object({
    cachesize: v.nullable(v.pipe(v.number(), v.integer())),
    capture_buffer_size: v.nullable(v.pipe(v.number(), v.integer())),
    certificate_compression: v.picklist(['auto', 'disabled']),
    ctx_cache_size: v.pipe(v.number(), v.integer()),
    default_dh_param: v.pipe(v.number(), v.integer()),
    force_private_cache: v.boolean(),
    hard_maxrecord: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
    ),
    keylog: v.picklist(['enabled', 'disabled']),
    lifetime: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
    maxrecord: v.nullable(v.pipe(v.number(), v.integer())),
    ocsp_update_max_delay: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('SSL Maximum Interval Between Two Automatic Updates of the same OCSP Response'),
    ),
    ocsp_update_min_delay: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('SSL Minimum Interval Between Two Automatic Updates of the same OCSP Response'),
    ),
  }),
)

export type TuneSslOptions = v.InferOutput<typeof TuneSslOptionsSchema>

export const TuneVarsOptionsSchema = v.partial(
  v.object({
    global_max_size: v.nullable(v.pipe(v.number(), v.integer())),
    proc_max_size: v.nullable(v.pipe(v.number(), v.integer())),
    reqres_max_size: v.nullable(v.pipe(v.number(), v.integer())),
    sess_max_size: v.nullable(v.pipe(v.number(), v.integer())),
    txn_max_size: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type TuneVarsOptions = v.InferOutput<typeof TuneVarsOptionsSchema>

export const TuneZlibOptionsSchema = v.partial(
  v.object({
    memlevel: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(9)),
    windowsize: v.pipe(v.number(), v.integer(), v.minValue(8), v.maxValue(15)),
  }),
)

export type TuneZlibOptions = v.InferOutput<typeof TuneZlibOptionsSchema>

export const WurflOptionsSchema = v.partial(
  v.object({
    cache_size: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Sets the WURFL Useragent cache size'),
    ),
    data_file: v.pipe(v.string(), v.description('The path of the WURFL data file')),
    information_list: v.pipe(
      v.string(),
      v.description('A space-delimited list of WURFL capabilities'),
    ),
    information_list_separator: v.pipe(
      v.string(),
      v.description(
        'A char that will be used to separate values in a response header containing WURFL results',
      ),
    ),
    patch_file: v.pipe(v.string(), v.description('A list of WURFL patch file paths')),
  }),
)

export type WurflOptions = v.InferOutput<typeof WurflOptionsSchema>

export const GlobalBaseSchema = v.pipe(
  v.partial(
    v.strictObject({
      chroot: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
      close_spread_time: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
      cluster_secret: v.string(),
      cpu_affinity: v.pipe(
        v.object({
          affinity: v.picklist(['per-core', 'per-group', 'auto', 'per-thread', 'per-ccx']),
          argument: v.optional(
            v.pipe(
              v.picklist(['auto', 'loose']),
              v.description('Optional argument used together with the per-group affinity.'),
            ),
          ),
        }),
        v.description(
          'Defines how threads are bound to cpus. Mirrors the HAProxy 3.4 cpu-affinity directive.\n',
        ),
      ),
      cpu_maps: v.array(v.object({ cpu_set: v.string(), process: v.string() })),
      cpu_policy: v.picklist([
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
      cpu_set: v.array(
        v.object({
          directive: v.picklist([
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
          set: v.optional(v.string()),
        }),
      ),
      daemon: v.boolean(),
      debug_options: DebugOptionsSchema,
      default_path: v.object({
        path: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
        type: v.picklist(['current', 'config', 'parent', 'origin']),
      }),
      description: v.pipe(v.string(), v.description('Text that describes the instance')),
      device_atlas_options: DeviceAtlasOptionsSchema,
      dns_accept_family: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
      environment_options: EnvironmentOptionsSchema,
      expose_deprecated_directives: v.boolean(),
      expose_experimental_directives: v.boolean(),
      external_check: v.boolean(),
      fifty_one_degrees_options: FiftyOneDegreesOptionsSchema,
      filter_api: v.picklist(['default', 'downgrade-to-legacy']),
      force_cfg_parser_pause: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Pause the configuration parser to simulate long reloads'),
      ),
      gid: v.pipe(v.number(), v.integer()),
      grace: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Defines a delay between SIGUSR1 and real soft-stop'),
      ),
      group: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
      h1_accept_payload_with_any_method: v.boolean(),
      h1_case_adjust: v.array(v.object({ from: v.string(), to: v.string() })),
      h1_case_adjust_file: v.string(),
      h1_do_not_close_on_insecure_transfer_encoding: v.boolean(),
      h2_workaround_bogus_websocket_clients: v.boolean(),
      hard_stop_after: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
      harden: v.partial(
        v.object({
          reject_privileged_ports: v.partial(
            v.object({
              quic: v.picklist(['enabled', 'disabled']),
              tcp: v.picklist(['enabled', 'disabled']),
            }),
          ),
        }),
      ),
      http_client_options: HttpClientOptionsSchema,
      http_err_codes: v.pipe(
        v.array(HttpCodesSchema),
        v.description('Replace, reduce or extend the list of status codes that define an error'),
      ),
      http_fail_codes: v.pipe(
        v.array(HttpCodesSchema),
        v.description('Replace, reduce or extend the list of status codes that define a failure'),
      ),
      insecure_fork_wanted: v.boolean(),
      insecure_setuid_wanted: v.boolean(),
      jwt_options: JwtOptionsSchema,
      limited_quic: v.boolean(),
      localpeer: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
      log_send_hostname: v.object({
        enabled: v.picklist(['enabled', 'disabled']),
        param: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
      }),
      log_tag: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
      lua_options: LuaOptionsSchema,
      'master-worker': v.boolean(),
      max_threads_per_group: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
        v.description(
          'Defines the maximum number of threads in a thread group. The minimum value is\n1 and the maximum value is 64 on 64-bit systems (32 on 32-bit systems).\n',
        ),
      ),
      metadata: v.record(v.string(), v.object({})),
      mworker_max_reloads: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('The number of times a worker can survive a reload'),
      ),
      nbthread: v.pipe(v.number(), v.integer()),
      no_quic: v.pipe(v.boolean(), v.description('Disable the use of the QUIC protocol')),
      node: v.string(),
      numa_cpu_mapping: v.picklist(['enabled', 'disabled']),
      ocsp_update_options: OcspUpdateOptionsSchema,
      performance_options: PerformanceOptionsSchema,
      pidfile: v.string(),
      pp2_never_send_local: v.boolean(),
      prealloc_fd: v.boolean(),
      runtime_apis: v.array(
        v.intersect([
          BindParamsSchema,
          v.object({
            address: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
            name: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
          }),
        ]),
      ),
      set_dumpable: v.boolean(),
      set_var: v.array(v.object({ expr: v.string(), name: v.string() })),
      set_var_fmt: v.array(v.object({ format: v.string(), name: v.string() })),
      setcap: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
      shm_stats_file: v.pipe(
        v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        v.description('Shared Memory Statistics File (EXPERIMENTAL)'),
      ),
      shm_stats_file_max_objects: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description(
          'Maximum number of objects the shared memory used for shared counters will be able to store per thread group. (EXPERIMENTAL)',
        ),
      ),
      ssl_options: SslOptionsSchema,
      stats_calculate_max_counters: v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description(
          'Activates or deactivates the calculation of stats max counters.\nDefaults to enabled in HAProxy.\n',
        ),
      ),
      stats_file: v.string(),
      stats_maxconn: v.nullable(v.pipe(v.number(), v.integer())),
      stats_timeout: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
      strict_limits: v.boolean(),
      thread_group_lines: v.array(v.object({ group: v.string(), num_or_range: v.string() })),
      thread_groups: v.pipe(v.number(), v.integer()),
      tune_buffer_options: TuneBufferOptionsSchema,
      tune_lua_options: TuneLuaOptionsSchema,
      tune_options: TuneOptionsSchema,
      tune_quic_options: TuneQuicOptionsSchema,
      tune_ssl_options: TuneSslOptionsSchema,
      tune_vars_options: TuneVarsOptionsSchema,
      tune_zlib_options: TuneZlibOptionsSchema,
      uid: v.pipe(v.number(), v.integer()),
      ulimit_n: v.pipe(v.number(), v.integer()),
      user: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
      warn_blocked_traffic_after: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
        v.description('Delay after which a stuck task triggers a warning'),
      ),
      wurfl_options: WurflOptionsSchema,
    }),
  ),
  v.description('HAProxy global configuration'),
)

export type GlobalBase = v.InferOutput<typeof GlobalBaseSchema>

export const GlobalSchema = v.pipe(
  v.intersect([GlobalBaseSchema, v.partial(v.object({ log_target_list: LogTargetsSchema }))]),
  v.description('Frontend with all its children resources'),
)

export type Global = v.InferOutput<typeof GlobalSchema>

export const GroupSchema = v.pipe(
  v.object({
    metadata: v.optional(v.record(v.string(), v.object({}))),
    name: v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:${}"]+$/)),
    users: v.optional(v.string()),
  }),
  v.description('HAProxy userlist group'),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const GroupsSchema = v.pipe(
  v.array(GroupSchema),
  v.description('HAProxy userlist groups array'),
)

export type Groups = v.InferOutput<typeof GroupsSchema>

export const HealthSchema = v.partial(v.object({ haproxy: v.picklist(['up', 'down', 'unknown']) }))

export type Health = v.InferOutput<typeof HealthSchema>

export const HealthCheckSchema = v.object({})

export type HealthCheck = v.InferOutput<typeof HealthCheckSchema>

export const HealthChecksSchema = v.array(HealthCheckSchema)

export type HealthChecks = v.InferOutput<typeof HealthChecksSchema>

export const HealthcheckBaseSchema = v.pipe(
  v.object({
    httpchk_params: v.optional(HttpchkParamsSchema),
    mysql_check_params: v.optional(MysqlCheckParamsSchema),
    name: v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/)),
    pgsql_check_params: v.optional(PgsqlCheckParamsSchema),
    smtpchk_params: v.optional(SmtpchkParamsSchema),
    type: v.optional(
      v.picklist([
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
  }),
  v.description("HealthCheck with all it's children resources"),
)

export type HealthcheckBase = v.InferOutput<typeof HealthcheckBaseSchema>

export const HealthcheckSchema = v.pipe(
  v.intersect([
    HealthcheckBaseSchema,
    v.partial(v.object({ http_check_list: HttpChecksSchema, tcp_check_list: TcpChecksSchema })),
  ]),
  v.description("HealthCheck with all it's children resources"),
)

export type Healthcheck = v.InferOutput<typeof HealthcheckSchema>

export const HealthchecksSchema = v.pipe(
  v.array(HealthcheckSchema),
  v.description('HAProxy healthchecks array'),
)

export type Healthchecks = v.InferOutput<typeof HealthchecksSchema>

export const HttpErrorsSectionSchema = v.pipe(
  v.strictObject({
    error_files: v.array(ErrorfileSchema),
    metadata: v.optional(v.record(v.string(), v.object({}))),
    name: v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_]+$/)),
  }),
  v.description('A globally declared group of HTTP errors'),
  v.metadata({
    examples: [
      {
        error_files: [
          { code: 400, name: '/etc/haproxy/errorfiles/site1/400.http' },
          { code: 404, name: '/etc/haproxy/errorfiles/site1/404.http' },
        ],
        name: 'website-1',
      },
    ],
  }),
)

export type HttpErrorsSection = v.InferOutput<typeof HttpErrorsSectionSchema>

export const HttpErrorsSectionsSchema = v.pipe(
  v.array(HttpErrorsSectionSchema),
  v.description('An array of HAProxy http-error sections'),
)

export type HttpErrorsSections = v.InferOutput<typeof HttpErrorsSectionsSchema>

export const HttpHardeningSchema = v.pipe(
  v.object({
    all: v.optional(
      v.pipe(
        v.picklist(['on', 'off']),
        v.description('Enables or disables every hardening check.'),
      ),
    ),
    all_delete: v.optional(
      v.pipe(v.picklist(['on', 'off']), v.description('Enables or disables every delete check.')),
    ),
    all_reject: v.optional(
      v.pipe(v.picklist(['on', 'off']), v.description('Enables or disables every reject check.')),
    ),
    delete_all_trailer_fields: v.optional(
      v.pipe(v.picklist(['on', 'off']), v.description('Deletes all trailer fields.')),
    ),
    delete_underscore_in_header_name: v.optional(
      v.pipe(
        v.picklist(['on', 'off']),
        v.description('Deletes header fields whose name contains an underscore.'),
      ),
    ),
    delete_underscore_in_trailer_name: v.optional(
      v.pipe(
        v.picklist(['on', 'off']),
        v.description('Deletes trailer fields whose name contains an underscore.'),
      ),
    ),
    delete_unregistered_header_fields: v.optional(
      v.pipe(v.picklist(['on', 'off']), v.description('Deletes unregistered header fields.')),
    ),
    delete_unregistered_trailer_fields: v.optional(
      v.pipe(v.picklist(['on', 'off']), v.description('Deletes unregistered trailer fields.')),
    ),
    from: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/)),
        v.description('Profile whose settings are copied when this profile is declared.'),
      ),
    ),
    metadata: v.optional(v.record(v.string(), v.object({}))),
    name: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/)),
      v.description(
        'Name of the HTTP hardening profile. The reserved name "auto" cannot be declared.',
      ),
    ),
    reject_content_length_leading_zero: v.optional(
      v.pipe(
        v.picklist(['on', 'off']),
        v.description('Rejects a Content-Length value with a leading zero.'),
      ),
    ),
    reject_content_length_with_te: v.optional(
      v.pipe(
        v.picklist(['on', 'off']),
        v.description('Rejects a message carrying both Content-Length and Transfer-Encoding.'),
      ),
    ),
    reject_ctl_in_header_trailer: v.optional(
      v.pipe(
        v.picklist(['on', 'off']),
        v.description('Rejects control characters in header or trailer values.'),
      ),
    ),
    reject_duplicate_host_header: v.optional(
      v.pipe(v.picklist(['on', 'off']), v.description('Rejects duplicate Host headers.')),
    ),
    reject_header_trailer_folding: v.optional(
      v.pipe(v.picklist(['on', 'off']), v.description('Rejects folded header or trailer lines.')),
    ),
    reject_lowercase_method: v.optional(
      v.pipe(
        v.picklist(['on', 'off']),
        v.description('Rejects methods containing lowercase characters.'),
      ),
    ),
    reject_underscore_in_header_name: v.optional(
      v.pipe(
        v.picklist(['on', 'off']),
        v.description('Rejects header names containing an underscore.'),
      ),
    ),
    reject_underscore_in_trailer_name: v.optional(
      v.pipe(
        v.picklist(['on', 'off']),
        v.description('Rejects trailer names containing an underscore.'),
      ),
    ),
  }),
  v.description('Defines a named HTTP hardening profile.'),
)

export type HttpHardening = v.InferOutput<typeof HttpHardeningSchema>

export const HttpHardeningsSchema = v.pipe(
  v.array(HttpHardeningSchema),
  v.description('List of HTTP hardening profiles'),
)

export type HttpHardenings = v.InferOutput<typeof HttpHardeningsSchema>

export const InfoSchema = v.pipe(
  v.partial(
    v.object({
      api: v.partial(
        v.object({
          build_date: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('HAProxy Dataplane API build date'),
          ),
          version: v.pipe(v.string(), v.description('HAProxy Dataplane API version string')),
        }),
      ),
      system: v.partial(
        v.object({
          cpu_info: v.partial(
            v.object({
              model: v.string(),
              num_cpus: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of logical CPUs'),
              ),
            }),
          ),
          hostname: v.pipe(v.string(), v.description('Hostname where the HAProxy is running')),
          mem_info: v.partial(
            v.object({
              dataplaneapi_memory: v.pipe(v.number(), v.integer()),
              free_memory: v.pipe(v.number(), v.integer()),
              total_memory: v.pipe(v.number(), v.integer()),
            }),
          ),
          os_string: v.pipe(v.string(), v.description('OS string')),
          time: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Current time in milliseconds since Epoch.'),
          ),
          uptime: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('System uptime'),
          ),
        }),
      ),
    }),
  ),
  v.description('General API, OS and hardware information'),
  v.metadata({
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
  }),
)

export type Info = v.InferOutput<typeof InfoSchema>

export const LogForwardBaseSchema = v.pipe(
  v.strictObject({
    'assume-rfc6587-ntf': v.optional(v.boolean()),
    backlog: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    'dont-parse-log': v.optional(v.boolean()),
    host: v.optional(
      v.pipe(
        v.picklist(['append', 'fill', 'keep', 'replace']),
        v.description('How the host field is handled when forwarding logs'),
      ),
    ),
    maxconn: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    metadata: v.optional(v.record(v.string(), v.object({}))),
    name: v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/)),
    timeout_client: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
    ),
  }),
  v.description('HAProxy log forward configuration'),
)

export type LogForwardBase = v.InferOutput<typeof LogForwardBaseSchema>

export const LogForwardSchema = v.pipe(
  v.intersect([
    LogForwardBaseSchema,
    v.partial(
      v.object({
        binds: v.record(v.string(), BindSchema),
        dgram_binds: v.record(v.string(), DgramBindSchema),
        log_target_list: LogTargetsSchema,
      }),
    ),
  ]),
  v.description('LogForward with all its children resources'),
)

export type LogForward = v.InferOutput<typeof LogForwardSchema>

export const LogForwardsSchema = v.pipe(
  v.array(LogForwardSchema),
  v.description('HAProxy log forwards array'),
)

export type LogForwards = v.InferOutput<typeof LogForwardsSchema>

export const LogProfileStepSchema = v.pipe(
  v.object({
    drop: v.optional(
      v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('If enabled, no log shall be emitted for the given step.'),
      ),
    ),
    format: v.optional(
      v.pipe(
        v.string(),
        v.description('Override "log-format" or "error-log-format" strings depending on the step.'),
      ),
    ),
    metadata: v.optional(v.record(v.string(), v.object({}))),
    sd: v.optional(v.pipe(v.string(), v.description('Override the "log-format-sd" string.'))),
    step: v.pipe(
      v.picklist([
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
      ]),
      v.description('Logging step name.'),
    ),
  }),
  v.description('Defines what to log for a given step.'),
)

export type LogProfileStep = v.InferOutput<typeof LogProfileStepSchema>

export const LogProfileStepsSchema = v.pipe(
  v.array(LogProfileStepSchema),
  v.description('List of steps where to override the logging.'),
)

export type LogProfileSteps = v.InferOutput<typeof LogProfileStepsSchema>

export const LogProfileSchema = v.pipe(
  v.object({
    log_tag: v.optional(
      v.pipe(
        v.string(),
        v.description('Override syslog log tag set by other "log-tag" directives.'),
      ),
    ),
    metadata: v.optional(v.record(v.string(), v.object({}))),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Name of the logging profile.'),
    ),
    steps: v.optional(LogProfileStepsSchema),
  }),
  v.description('Defines a logging profile for one or more steps.'),
)

export type LogProfile = v.InferOutput<typeof LogProfileSchema>

export const LogProfilesSchema = v.pipe(
  v.array(LogProfileSchema),
  v.description('List of Logging Profiles'),
)

export type LogProfiles = v.InferOutput<typeof LogProfilesSchema>

export const LoggersSectionBaseSchema = v.pipe(
  v.strictObject({
    metadata: v.optional(v.record(v.string(), v.object({}))),
    name: v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/)),
  }),
  v.description(
    'A named group of log targets. It is referenced by name from the log\ntargets of other sections and from the do-log action.\n',
  ),
)

export type LoggersSectionBase = v.InferOutput<typeof LoggersSectionBaseSchema>

export const LoggersSectionSchema = v.pipe(
  v.intersect([
    LoggersSectionBaseSchema,
    v.partial(v.object({ log_target_list: LogTargetsSchema })),
  ]),
  v.description('Loggers section with all its children resources'),
)

export type LoggersSection = v.InferOutput<typeof LoggersSectionSchema>

export const LoggersSectionsSchema = v.pipe(
  v.array(LoggersSectionSchema),
  v.description('HAProxy loggers sections array'),
)

export type LoggersSections = v.InferOutput<typeof LoggersSectionsSchema>

export const MailerEntrySchema = v.pipe(
  v.object({
    address: v.pipe(v.string(), v.regex(/^\S+$/)),
    metadata: v.optional(v.record(v.string(), v.object({}))),
    name: v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_${}"]+$/)),
    port: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
  }),
  v.description('Mailer entry of a Mailers section'),
)

export type MailerEntry = v.InferOutput<typeof MailerEntrySchema>

export const MailerEntriesSchema = v.pipe(
  v.array(MailerEntrySchema),
  v.description('HAProxy mailer entries'),
)

export type MailerEntries = v.InferOutput<typeof MailerEntriesSchema>

export const MailersSectionBaseSchema = v.pipe(
  v.strictObject({
    metadata: v.optional(v.record(v.string(), v.object({}))),
    name: v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_]+$/)),
    timeout: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Timeout to send an email in milliseconds'),
      ),
    ),
  }),
  v.description('A list of SMTP servers used by HAProxy to send emails.'),
)

export type MailersSectionBase = v.InferOutput<typeof MailersSectionBaseSchema>

export const MailersSectionSchema = v.pipe(
  v.intersect([
    MailersSectionBaseSchema,
    v.partial(v.object({ mailer_entries: v.record(v.string(), MailerEntrySchema) })),
  ]),
  v.description('MailersSection with all its children resources'),
)

export type MailersSection = v.InferOutput<typeof MailersSectionSchema>

export const MailersSectionsSchema = v.pipe(
  v.array(MailersSectionSchema),
  v.description('HAProxy mailers_section array'),
)

export type MailersSections = v.InferOutput<typeof MailersSectionsSchema>

export const MapSchema = v.pipe(
  v.partial(
    v.object({
      description: v.string(),
      file: v.string(),
      id: v.string(),
      size: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('File size in bytes.'),
      ),
      storage_name: v.string(),
    }),
  ),
  v.description('Map File'),
)

export type Map = v.InferOutput<typeof MapSchema>

export const MapEntrySchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.metadata({ readOnly: true })),
      key: v.string(),
      value: v.string(),
    }),
  ),
  v.description('One Map Entry'),
)

export type MapEntry = v.InferOutput<typeof MapEntrySchema>

export const MapEntriesSchema = v.pipe(
  v.array(MapEntrySchema),
  v.description('Entries of one runtime map'),
)

export type MapEntries = v.InferOutput<typeof MapEntriesSchema>

export const MapsSchema = v.pipe(v.array(MapSchema), v.description('Array of runtime map files'))

export type Maps = v.InferOutput<typeof MapsSchema>

export const NameserverSchema = v.pipe(
  v.object({
    address: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
    metadata: v.optional(v.record(v.string(), v.object({}))),
    name: v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:${}"]+$/)),
    port: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)))),
  }),
  v.description('Nameserver used in Runtime DNS configuration'),
  v.metadata({ examples: [{ address: '10.0.0.1', name: 'ns1', port: 53 }] }),
)

export type Nameserver = v.InferOutput<typeof NameserverSchema>

export const NameserversSchema = v.pipe(
  v.array(NameserverSchema),
  v.description('Nameservers array'),
)

export type Nameservers = v.InferOutput<typeof NameserversSchema>

export const NativeStatStatsSchema = v.pipe(
  v.partial(
    v.object({
      act: v.nullable(v.pipe(v.number(), v.integer())),
      addr: v.string(),
      agent_code: v.nullable(v.pipe(v.number(), v.integer())),
      agent_desc: v.string(),
      agent_duration: v.nullable(v.pipe(v.number(), v.integer())),
      agent_fall: v.nullable(v.pipe(v.number(), v.integer())),
      agent_health: v.nullable(v.pipe(v.number(), v.integer())),
      agent_rise: v.nullable(v.pipe(v.number(), v.integer())),
      agent_status: v.picklist([
        'UNK',
        'INI',
        'SOCKERR',
        'L4OK',
        'L4TOUT',
        'L4CON',
        'L7OK',
        'L7STS',
      ]),
      algo: v.string(),
      bck: v.nullable(v.pipe(v.number(), v.integer())),
      bin: v.nullable(v.pipe(v.number(), v.integer())),
      bout: v.nullable(v.pipe(v.number(), v.integer())),
      check_code: v.nullable(v.pipe(v.number(), v.integer())),
      check_desc: v.string(),
      check_duration: v.nullable(v.pipe(v.number(), v.integer())),
      check_fall: v.nullable(v.pipe(v.number(), v.integer())),
      check_health: v.nullable(v.pipe(v.number(), v.integer())),
      check_rise: v.nullable(v.pipe(v.number(), v.integer())),
      check_status: v.picklist([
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
      chkdown: v.nullable(v.pipe(v.number(), v.integer())),
      chkfail: v.nullable(v.pipe(v.number(), v.integer())),
      cli_abrt: v.nullable(v.pipe(v.number(), v.integer())),
      comp_byp: v.nullable(v.pipe(v.number(), v.integer())),
      comp_in: v.nullable(v.pipe(v.number(), v.integer())),
      comp_out: v.nullable(v.pipe(v.number(), v.integer())),
      comp_rsp: v.nullable(v.pipe(v.number(), v.integer())),
      conn_rate: v.nullable(v.pipe(v.number(), v.integer())),
      conn_rate_max: v.nullable(v.pipe(v.number(), v.integer())),
      conn_tot: v.nullable(v.pipe(v.number(), v.integer())),
      cookie: v.string(),
      ctime: v.nullable(v.pipe(v.number(), v.integer())),
      dcon: v.nullable(v.pipe(v.number(), v.integer())),
      downtime: v.nullable(v.pipe(v.number(), v.integer())),
      dreq: v.nullable(v.pipe(v.number(), v.integer())),
      dresp: v.nullable(v.pipe(v.number(), v.integer())),
      dses: v.nullable(v.pipe(v.number(), v.integer())),
      econ: v.nullable(v.pipe(v.number(), v.integer())),
      ereq: v.nullable(v.pipe(v.number(), v.integer())),
      eresp: v.nullable(v.pipe(v.number(), v.integer())),
      hanafail: v.string(),
      hrsp_1xx: v.nullable(v.pipe(v.number(), v.integer())),
      hrsp_2xx: v.nullable(v.pipe(v.number(), v.integer())),
      hrsp_3xx: v.nullable(v.pipe(v.number(), v.integer())),
      hrsp_4xx: v.nullable(v.pipe(v.number(), v.integer())),
      hrsp_5xx: v.nullable(v.pipe(v.number(), v.integer())),
      hrsp_other: v.nullable(v.pipe(v.number(), v.integer())),
      iid: v.nullable(v.pipe(v.number(), v.integer())),
      intercepted: v.nullable(v.pipe(v.number(), v.integer())),
      last_agt: v.nullable(v.string()),
      last_chk: v.nullable(v.string()),
      lastchg: v.nullable(v.pipe(v.number(), v.integer())),
      lastsess: v.nullable(v.pipe(v.number(), v.integer())),
      lbtot: v.nullable(v.pipe(v.number(), v.integer())),
      mode: v.picklist(['tcp', 'http', 'health', 'unknown']),
      pid: v.nullable(v.pipe(v.number(), v.integer())),
      qcur: v.nullable(v.pipe(v.number(), v.integer())),
      qlimit: v.nullable(v.pipe(v.number(), v.integer())),
      qmax: v.nullable(v.pipe(v.number(), v.integer())),
      qtime: v.nullable(v.pipe(v.number(), v.integer())),
      rate: v.nullable(v.pipe(v.number(), v.integer())),
      rate_lim: v.nullable(v.pipe(v.number(), v.integer())),
      rate_max: v.nullable(v.pipe(v.number(), v.integer())),
      req_rate: v.nullable(v.pipe(v.number(), v.integer())),
      req_rate_max: v.nullable(v.pipe(v.number(), v.integer())),
      req_tot: v.nullable(v.pipe(v.number(), v.integer())),
      rtime: v.nullable(v.pipe(v.number(), v.integer())),
      scur: v.nullable(v.pipe(v.number(), v.integer())),
      sid: v.nullable(v.pipe(v.number(), v.integer())),
      slim: v.nullable(v.pipe(v.number(), v.integer())),
      smax: v.nullable(v.pipe(v.number(), v.integer())),
      srv_abrt: v.nullable(v.pipe(v.number(), v.integer())),
      status: v.picklist(['UP', 'DOWN', 'NOLB', 'MAINT', 'no check']),
      stot: v.nullable(v.pipe(v.number(), v.integer())),
      throttle: v.nullable(v.pipe(v.number(), v.integer())),
      tracked: v.string(),
      ttime: v.nullable(v.pipe(v.number(), v.integer())),
      weight: v.nullable(v.pipe(v.number(), v.integer())),
      wredis: v.nullable(v.pipe(v.number(), v.integer())),
      wretr: v.nullable(v.pipe(v.number(), v.integer())),
    }),
  ),
  v.metadata({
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
  }),
)

export type NativeStatStats = v.InferOutput<typeof NativeStatStatsSchema>

export const NativeStatSchema = v.pipe(
  v.partial(
    v.object({
      backend_name: v.string(),
      name: v.string(),
      stats: NativeStatStatsSchema,
      type: v.picklist(['backend', 'server', 'frontend']),
    }),
  ),
  v.description('Current stats for one object.'),
)

export type NativeStat = v.InferOutput<typeof NativeStatSchema>

export const NativeStatsSchema = v.pipe(
  v.partial(
    v.object({ error: v.string(), runtimeAPI: v.string(), stats: v.array(NativeStatSchema) }),
  ),
  v.description('HAProxy stats array'),
)

export type NativeStats = v.InferOutput<typeof NativeStatsSchema>

export const PeerEntrySchema = v.pipe(
  v.object({
    address: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
    metadata: v.optional(v.record(v.string(), v.object({}))),
    name: v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:${}"]+$/)),
    port: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
    shard: v.optional(v.pipe(v.number(), v.integer())),
  }),
  v.description('Peer Entry from peers table'),
)

export type PeerEntry = v.InferOutput<typeof PeerEntrySchema>

export const PeerEntriesSchema = v.pipe(
  v.array(PeerEntrySchema),
  v.description('HAProxy peer entries array'),
)

export type PeerEntries = v.InferOutput<typeof PeerEntriesSchema>

export const PeerSectionBaseSchema = v.pipe(
  v.strictObject({
    default_bind: v.optional(DefaultBindSchema),
    default_server: v.optional(DefaultServerSchema),
    disabled: v.optional(v.boolean()),
    enabled: v.optional(v.boolean()),
    metadata: v.optional(v.record(v.string(), v.object({}))),
    name: v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/)),
    shards: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'In some configurations, one would like to distribute the stick-table contents\nto some peers in place of sending all the stick-table contents to each peer\ndeclared in the "peers" section. In such cases, "shards" specifies the\nnumber of peer involved in this stick-table contents distribution.',
        ),
      ),
    ),
  }),
  v.description('HAProxy peer_section configuration'),
)

export type PeerSectionBase = v.InferOutput<typeof PeerSectionBaseSchema>

export const TableSchema = v.object({
  expire: v.optional(v.nullable(v.pipe(v.string(), v.regex(/^\d+(ms|s|m|h|d)?$/)))),
  metadata: v.optional(v.record(v.string(), v.object({}))),
  name: v.string(),
  no_purge: v.optional(v.boolean()),
  recv_only: v.optional(v.boolean()),
  size: v.optional(v.pipe(v.string(), v.regex(/^\d+(k|K|m|M|g|G)?$/))),
  store: v.optional(v.string()),
  type: v.optional(v.picklist(['ip', 'integer', 'string', 'binary'])),
  type_len: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  write_to: v.optional(v.nullable(v.string())),
})

export type Table = v.InferOutput<typeof TableSchema>

export const PeerSectionSchema = v.pipe(
  v.intersect([
    PeerSectionBaseSchema,
    v.partial(
      v.object({
        binds: v.record(v.string(), BindSchema),
        log_target_list: LogTargetsSchema,
        peer_entries: v.record(v.string(), PeerEntrySchema),
        servers: v.record(v.string(), ServerSchema),
        tables: v.record(v.string(), TableSchema),
      }),
    ),
  ]),
  v.description('Peer Section with all its children resources'),
)

export type PeerSection = v.InferOutput<typeof PeerSectionSchema>

export const PeerSectionsSchema = v.pipe(
  v.array(PeerSectionSchema),
  v.description('HAProxy peer_section array'),
)

export type PeerSections = v.InferOutput<typeof PeerSectionsSchema>

export const ProcessInfoItemSchema = v.partial(
  v.object({
    active_peers: v.nullable(v.pipe(v.number(), v.integer())),
    busy_polling: v.nullable(v.pipe(v.number(), v.integer())),
    bytes_out_rate: v.nullable(v.pipe(v.number(), v.integer())),
    compress_bps_in: v.nullable(v.pipe(v.number(), v.integer())),
    compress_bps_out: v.nullable(v.pipe(v.number(), v.integer())),
    compress_bps_rate_lim: v.nullable(v.pipe(v.number(), v.integer())),
    conn_rate: v.nullable(v.pipe(v.number(), v.integer())),
    conn_rate_limit: v.nullable(v.pipe(v.number(), v.integer())),
    connected_peers: v.nullable(v.pipe(v.number(), v.integer())),
    cum_conns: v.nullable(v.pipe(v.number(), v.integer())),
    cum_req: v.nullable(v.pipe(v.number(), v.integer())),
    cum_ssl_conns: v.nullable(v.pipe(v.number(), v.integer())),
    curr_conns: v.nullable(v.pipe(v.number(), v.integer())),
    curr_ssl_conns: v.nullable(v.pipe(v.number(), v.integer())),
    dropped_logs: v.nullable(v.pipe(v.number(), v.integer())),
    failed_resolutions: v.nullable(v.pipe(v.number(), v.integer())),
    hard_max_conn: v.nullable(v.pipe(v.number(), v.integer())),
    idle_pct: v.nullable(v.pipe(v.number(), v.integer())),
    jobs: v.nullable(v.pipe(v.number(), v.integer())),
    listeners: v.nullable(v.pipe(v.number(), v.integer())),
    max_conn: v.nullable(v.pipe(v.number(), v.integer())),
    max_conn_rate: v.nullable(v.pipe(v.number(), v.integer())),
    max_pipes: v.nullable(v.pipe(v.number(), v.integer())),
    max_sess_rate: v.nullable(v.pipe(v.number(), v.integer())),
    max_sock: v.nullable(v.pipe(v.number(), v.integer())),
    max_ssl_conns: v.nullable(v.pipe(v.number(), v.integer())),
    max_ssl_rate: v.nullable(v.pipe(v.number(), v.integer())),
    max_zlib_mem_usage: v.nullable(v.pipe(v.number(), v.integer())),
    mem_max_mb: v.nullable(v.pipe(v.number(), v.integer())),
    nbthread: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Number of threads'),
    ),
    node: v.string(),
    pid: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Process id of the replying worker process'),
    ),
    pipes_free: v.nullable(v.pipe(v.number(), v.integer())),
    pipes_used: v.nullable(v.pipe(v.number(), v.integer())),
    pool_alloc_mb: v.nullable(v.pipe(v.number(), v.integer())),
    pool_failed: v.nullable(v.pipe(v.number(), v.integer())),
    pool_used_mb: v.nullable(v.pipe(v.number(), v.integer())),
    process_num: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Process number'),
    ),
    processes: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Number of spawned processes'),
    ),
    release_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('HAProxy version release date'),
    ),
    run_queue: v.nullable(v.pipe(v.number(), v.integer())),
    sess_rate: v.nullable(v.pipe(v.number(), v.integer())),
    sess_rate_limit: v.nullable(v.pipe(v.number(), v.integer())),
    ssl_backend_key_rate: v.nullable(v.pipe(v.number(), v.integer())),
    ssl_backend_max_key_rate: v.nullable(v.pipe(v.number(), v.integer())),
    ssl_cache_lookups: v.nullable(v.pipe(v.number(), v.integer())),
    ssl_cache_misses: v.nullable(v.pipe(v.number(), v.integer())),
    ssl_frontend_key_rate: v.nullable(v.pipe(v.number(), v.integer())),
    ssl_frontend_max_key_rate: v.nullable(v.pipe(v.number(), v.integer())),
    ssl_frontend_session_reuse: v.nullable(v.pipe(v.number(), v.integer())),
    ssl_rate: v.nullable(v.pipe(v.number(), v.integer())),
    ssl_rate_limit: v.nullable(v.pipe(v.number(), v.integer())),
    stopping: v.nullable(v.pipe(v.number(), v.integer())),
    tasks: v.nullable(v.pipe(v.number(), v.integer())),
    total_bytes_out: v.nullable(v.pipe(v.number(), v.integer())),
    ulimit_n: v.nullable(v.pipe(v.number(), v.integer())),
    unstoppable: v.nullable(v.pipe(v.number(), v.integer())),
    uptime: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('HAProxy uptime in s'),
    ),
    version: v.pipe(v.string(), v.description('HAProxy version string')),
    zlib_mem_usage: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type ProcessInfoItem = v.InferOutput<typeof ProcessInfoItemSchema>

export const ProcessInfoSchema = v.pipe(
  v.partial(v.object({ error: v.string(), info: ProcessInfoItemSchema, runtimeAPI: v.string() })),
  v.description('General HAProxy process information'),
)

export type ProcessInfo = v.InferOutput<typeof ProcessInfoSchema>

export const ProfilingSchema = v.pipe(
  v.partial(
    v.object({
      memory: v.pipe(
        v.picklist(['on', 'off']),
        v.description(
          'Memory usage profiling mode ("set profiling memory {on|off}"). Reported as "off" when HAProxy was built without USE_MEMORY_PROFILING.',
        ),
      ),
      tasks: v.pipe(
        v.picklist(['on', 'off', 'auto']),
        v.description('Per-task CPU profiling mode ("set profiling tasks {on|auto|off}").'),
      ),
      tasks_active: v.pipe(
        v.boolean(),
        v.description(
          'Whether per-task CPU profiling is currently collecting data. True for "on", and for "auto" once HAProxy has automatically enabled it.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('HAProxy runtime profiling state, as reported by "show profiling status".'),
)

export type Profiling = v.InferOutput<typeof ProfilingSchema>

export const ReloadSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}-\d+$/)),
      reload_timestamp: v.pipe(v.number(), v.integer()),
      response: v.string(),
      status: v.picklist(['failed', 'in_progress', 'succeeded']),
    }),
  ),
  v.description('HAProxy reload'),
  v.metadata({ examples: [{ id: '2019-01-03-44', status: 'in_progress' }] }),
)

export type Reload = v.InferOutput<typeof ReloadSchema>

export const ReloadsSchema = v.pipe(v.array(ReloadSchema), v.description('HAProxy reloads array'))

export type Reloads = v.InferOutput<typeof ReloadsSchema>

export const ResolverBaseSchema = v.pipe(
  v.object({
    accepted_payload_size: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(512), v.maxValue(8192)),
    ),
    hold_nx: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    hold_obsolete: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    hold_other: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    hold_refused: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    hold_timeout: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    hold_valid: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    metadata: v.optional(v.record(v.string(), v.object({}))),
    name: v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/)),
    'parse-resolv-conf': v.optional(v.boolean()),
    resolve_retries: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
    timeout_resolve: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
    timeout_retry: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
  }),
  v.description('Runtime DNS configuration'),
)

export type ResolverBase = v.InferOutput<typeof ResolverBaseSchema>

export const ResolverSchema = v.pipe(
  v.intersect([
    ResolverBaseSchema,
    v.partial(v.object({ nameservers: v.record(v.string(), NameserverSchema) })),
  ]),
  v.description('Resolver with all its children resources'),
)

export type Resolver = v.InferOutput<typeof ResolverSchema>

export const ResolversSchema = v.pipe(
  v.array(ResolverSchema),
  v.description('HAProxy resolvers array'),
)

export type Resolvers = v.InferOutput<typeof ResolversSchema>

export const RingBaseSchema = v.pipe(
  v.strictObject({
    backing_file: v.optional(
      v.pipe(v.string(), v.description('Optional file used to persist the ring buffer')),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('The description is an optional description string of the ring'),
      ),
    ),
    format: v.optional(
      v.pipe(
        v.picklist(['iso', 'local', 'raw', 'rfc3164', 'rfc5424', 'short', 'priority', 'timed']),
        v.description('Format used to store events into the ring buffer'),
      ),
    ),
    maxlen: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The maximum length of an event message stored into the ring'),
      ),
    ),
    metadata: v.optional(v.record(v.string(), v.object({}))),
    name: v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/)),
    size: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Optional size in bytes for the ring-buffer'),
      ),
    ),
    timeout_connect: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    timeout_server: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
  }),
  v.description('HAProxy ring configuration'),
)

export type RingBase = v.InferOutput<typeof RingBaseSchema>

export const RingSchema = v.pipe(
  v.intersect([
    RingBaseSchema,
    v.partial(v.object({ servers: v.record(v.string(), ServerSchema) })),
  ]),
  v.description('Ring with all its children resources'),
)

export type Ring = v.InferOutput<typeof RingSchema>

export const RingsSchema = v.pipe(v.array(RingSchema), v.description('HAProxy rings array'))

export type Rings = v.InferOutput<typeof RingsSchema>

export const RuntimeAddServerSchema = v.pipe(
  v.partial(
    v.object({
      address: v.pipe(v.pipe(v.string(), v.regex(/^[^\s]+$/)), v.metadata({ readOnly: true })),
      'agent-addr': v.pipe(v.string(), v.regex(/^[^\s]+$/)),
      'agent-check': v.picklist(['enabled', 'disabled']),
      'agent-inter': v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
      'agent-port': v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
      'agent-send': v.string(),
      allow_0rtt: v.boolean(),
      alpn: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
      backup: v.picklist(['enabled', 'disabled']),
      check: v.picklist(['enabled', 'disabled']),
      'check-send-proxy': v.picklist(['enabled', 'disabled']),
      'check-sni': v.pipe(v.string(), v.regex(/^[^\s]+$/)),
      'check-ssl': v.picklist(['enabled', 'disabled']),
      check_alpn: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
      check_proto: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
      check_via_socks4: v.picklist(['enabled', 'disabled']),
      ciphers: v.string(),
      ciphersuites: v.string(),
      crl_file: v.string(),
      downinter: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
      error_limit: v.nullable(v.pipe(v.number(), v.integer())),
      fall: v.nullable(v.pipe(v.number(), v.integer())),
      fastinter: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
      force_sslv3: v.picklist(['enabled', 'disabled']),
      force_tlsv10: v.picklist(['enabled', 'disabled']),
      force_tlsv11: v.picklist(['enabled', 'disabled']),
      force_tlsv12: v.picklist(['enabled', 'disabled']),
      force_tlsv13: v.picklist(['enabled', 'disabled']),
      health_check_address: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
      health_check_port: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
      ),
      id: v.pipe(v.string(), v.metadata({ readOnly: true })),
      inter: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
      maintenance: v.picklist(['enabled', 'disabled']),
      maxconn: v.nullable(v.pipe(v.number(), v.integer())),
      maxqueue: v.nullable(v.pipe(v.number(), v.integer())),
      minconn: v.nullable(v.pipe(v.number(), v.integer())),
      name: v.pipe(v.string(), v.metadata({ readOnly: true })),
      no_sslv3: v.picklist(['enabled', 'disabled']),
      no_tlsv10: v.picklist(['enabled', 'disabled']),
      no_tlsv11: v.picklist(['enabled', 'disabled']),
      no_tlsv12: v.picklist(['enabled', 'disabled']),
      no_tlsv13: v.picklist(['enabled', 'disabled']),
      npn: v.string(),
      observe: v.picklist(['layer4', 'layer7']),
      'on-error': v.picklist(['fastinter', 'fail-check', 'sudden-death', 'mark-down']),
      'on-marked-down': v.literal('shutdown-sessions'),
      'on-marked-up': v.literal('shutdown-backup-sessions'),
      pool_low_conn: v.nullable(v.pipe(v.number(), v.integer())),
      pool_max_conn: v.nullable(v.pipe(v.number(), v.integer())),
      pool_purge_delay: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
      port: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
        v.metadata({ readOnly: true }),
      ),
      proto: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
      'proxy-v2-options': v.array(
        v.picklist([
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
      rise: v.nullable(v.pipe(v.number(), v.integer())),
      'send-proxy': v.picklist(['enabled', 'disabled']),
      'send-proxy-v2': v.picklist(['enabled', 'disabled']),
      send_proxy_v2_ssl: v.picklist(['enabled', 'disabled']),
      send_proxy_v2_ssl_cn: v.picklist(['enabled', 'disabled']),
      slowstart: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
      sni: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
      source: v.string(),
      ssl: v.picklist(['enabled', 'disabled']),
      ssl_cafile: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
      ssl_certificate: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
      ssl_max_ver: v.picklist(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3']),
      ssl_min_ver: v.picklist(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3']),
      ssl_reuse: v.picklist(['enabled', 'disabled']),
      tfo: v.picklist(['enabled', 'disabled']),
      tls_tickets: v.picklist(['enabled', 'disabled']),
      track: v.string(),
      verify: v.picklist(['none', 'required']),
      verifyhost: v.string(),
      weight: v.nullable(v.pipe(v.number(), v.integer())),
      ws: v.picklist(['auto', 'h1', 'h2']),
    }),
  ),
  v.description("Settable properties when adding a new server using HAProxy's runtime."),
)

export type RuntimeAddServer = v.InferOutput<typeof RuntimeAddServerSchema>

export const RuntimeServerSchema = v.pipe(
  v.partial(
    v.object({
      address: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
      admin_state: v.picklist(['ready', 'maint', 'drain']),
      agent_addr: v.pipe(v.string(), v.metadata({ readOnly: true })),
      agent_port: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535))),
        v.metadata({ readOnly: true }),
      ),
      agent_state: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.metadata({ readOnly: true }),
      ),
      backend_forced_id: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.metadata({ readOnly: true }),
      ),
      backend_id: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.metadata({ readOnly: true }),
      ),
      backend_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
      check_addr: v.pipe(v.string(), v.metadata({ readOnly: true })),
      check_health: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.metadata({ readOnly: true }),
      ),
      check_port: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535))),
        v.metadata({ readOnly: true }),
      ),
      check_result: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.metadata({ readOnly: true }),
      ),
      check_state: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.metadata({ readOnly: true }),
      ),
      check_status: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.metadata({ readOnly: true }),
      ),
      forced_id: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.metadata({ readOnly: true }),
      ),
      fqdn: v.pipe(v.string(), v.metadata({ readOnly: true })),
      id: v.pipe(v.string(), v.metadata({ readOnly: true })),
      iweight: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
      last_time_change: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(v.string(), v.metadata({ readOnly: true })),
      operational_state: v.picklist(['up', 'down', 'stopping']),
      port: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
      srvrecord: v.pipe(v.string(), v.metadata({ readOnly: true })),
      use_ssl: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
      uweight: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ readOnly: true })),
      weight: v.nullable(v.pipe(v.number(), v.integer())),
    }),
  ),
  v.description('Runtime transient server properties'),
  v.metadata({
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
  }),
)

export type RuntimeServer = v.InferOutput<typeof RuntimeServerSchema>

export const RuntimeServersSchema = v.pipe(
  v.array(RuntimeServerSchema),
  v.description('HAProxy runtime servers array'),
)

export type RuntimeServers = v.InferOutput<typeof RuntimeServersSchema>

export const ServerTemplatesSchema = v.pipe(
  v.array(ServerTemplateSchema),
  v.description('HAProxy backend server templates array'),
)

export type ServerTemplates = v.InferOutput<typeof ServerTemplatesSchema>

export const ServersSchema = v.pipe(
  v.array(ServerSchema),
  v.description('HAProxy backend servers array'),
)

export type Servers = v.InferOutput<typeof ServersSchema>

export const SiteSchema = v.pipe(
  v.strictObject({
    farms: v.optional(
      v.array(
        v.object({
          balance: v.optional(BalanceSchema),
          cond: v.optional(v.picklist(['if', 'unless'])),
          cond_test: v.optional(v.string()),
          forwardfor: v.optional(ForwardforSchema),
          mode: v.optional(v.picklist(['http', 'tcp'])),
          name: v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/)),
          servers: v.optional(v.array(ServerSchema)),
          use_as: v.picklist(['default', 'conditional']),
        }),
      ),
    ),
    name: v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/)),
    service: v.optional(
      v.partial(
        v.object({
          http_connection_mode: v.picklist([
            'http-tunnel',
            'httpclose',
            'forced-close',
            'http-server-close',
            'http-keep-alive',
          ]),
          listeners: v.array(BindSchema),
          maxconn: v.nullable(v.pipe(v.number(), v.integer())),
          mode: v.picklist(['http', 'tcp']),
        }),
      ),
    ),
  }),
  v.description(
    'Site configuration. Sites are considered as one service and all farms connected to that service.\nFarms are connected to service using use-backend and default_backend directives. Sites let you\nconfigure simple HAProxy configurations, for more advanced options use /haproxy/configuration\nendpoints.\n',
  ),
  v.metadata({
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
  }),
)

export type Site = v.InferOutput<typeof SiteSchema>

export const SitesSchema = v.pipe(
  v.array(SiteSchema),
  v.description(
    'Sites array. Sites are considered as one service and all farms connected to that service.\nFarms are connected to service using use-backend and default_backend directives. Sites let you\nconfigure simple HAProxy configurations, for more advanced options use /haproxy/configuration\nendpoints.\n',
  ),
)

export type Sites = v.InferOutput<typeof SitesSchema>

export const SpoeAgentSchema = v.pipe(
  v.object({
    async: v.optional(v.picklist(['enabled', 'disabled'])),
    'continue-on-error': v.optional(v.literal('enabled')),
    'dontlog-normal': v.optional(v.picklist(['enabled', 'disabled'])),
    'engine-name': v.optional(v.string()),
    'force-set-var': v.optional(v.literal('enabled')),
    groups: v.optional(v.string()),
    hello_timeout: v.optional(v.pipe(v.number(), v.integer())),
    idle_timeout: v.optional(v.pipe(v.number(), v.integer())),
    log: v.optional(LogTargetsSchema),
    'max-frame-size': v.optional(v.pipe(v.number(), v.integer())),
    'max-waiting-frames': v.optional(v.pipe(v.number(), v.integer())),
    maxconnrate: v.optional(v.pipe(v.number(), v.integer())),
    maxerrrate: v.optional(v.pipe(v.number(), v.integer())),
    messages: v.optional(v.string()),
    name: v.string(),
    'option_set-on-error': v.optional(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.]+$/))),
    'option_set-process-time': v.optional(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.]+$/))),
    'option_set-total-time': v.optional(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.]+$/))),
    'option_var-prefix': v.optional(v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.]+$/))),
    pipelining: v.optional(v.picklist(['enabled', 'disabled'])),
    processing_timeout: v.optional(v.pipe(v.number(), v.integer())),
    'register-var-names': v.optional(v.string()),
    'send-frag-payload': v.optional(v.picklist(['enabled', 'disabled'])),
    'use-backend': v.optional(v.string()),
  }),
  v.description('SPOE agent configuration'),
)

export type SpoeAgent = v.InferOutput<typeof SpoeAgentSchema>

export const SpoeAgentsSchema = v.pipe(
  v.array(SpoeAgentSchema),
  v.description('SPOE Agents of one scope in SPOE file'),
)

export type SpoeAgents = v.InferOutput<typeof SpoeAgentsSchema>

export const SpoeFilesSchema = v.pipe(v.array(v.string()), v.description('SPOE files'))

export type SpoeFiles = v.InferOutput<typeof SpoeFilesSchema>

export const SpoeGroupSchema = v.pipe(
  v.object({ messages: v.optional(v.string()), name: v.string() }),
  v.description('SPOE group section configuration'),
)

export type SpoeGroup = v.InferOutput<typeof SpoeGroupSchema>

export const SpoeGroupsSchema = v.pipe(
  v.array(SpoeGroupSchema),
  v.description('SPOE Groups of one scope in SPOE file'),
)

export type SpoeGroups = v.InferOutput<typeof SpoeGroupsSchema>

export const SpoeMessageSchema = v.pipe(
  v.object({
    acl: v.optional(AclsSchema),
    args: v.optional(v.string()),
    event: v.optional(
      v.object({
        cond: v.optional(v.picklist(['if', 'unless'])),
        cond_test: v.optional(v.string()),
        name: v.picklist([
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
    name: v.string(),
  }),
  v.description('SPOE message section configuration'),
)

export type SpoeMessage = v.InferOutput<typeof SpoeMessageSchema>

export const SpoeMessagesSchema = v.pipe(
  v.array(SpoeMessageSchema),
  v.description('SPOE Messages of one scope in SPOE file'),
)

export type SpoeMessages = v.InferOutput<typeof SpoeMessagesSchema>

export const SpoeScopeSchema = v.pipe(v.string(), v.description('SPOE scope name'))

export type SpoeScope = v.InferOutput<typeof SpoeScopeSchema>

export const SpoeScopesSchema = v.pipe(v.array(SpoeScopeSchema), v.description('All SPOE Scopes'))

export type SpoeScopes = v.InferOutput<typeof SpoeScopesSchema>

export const SpoeTransactionSchema = v.pipe(
  v.partial(
    v.object({
      _version: v.pipe(v.number(), v.integer()),
      id: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
      status: v.picklist(['failed', 'in_progress', 'success']),
    }),
  ),
  v.description('SPOE configuration transaction'),
  v.metadata({
    examples: [{ _version: 2, id: '273e3385-2d0c-4fb1-aa27-93cbb31ff203', status: 'in_progress' }],
  }),
)

export type SpoeTransaction = v.InferOutput<typeof SpoeTransactionSchema>

export const SpoeTransactionsSchema = v.pipe(
  v.array(SpoeTransactionSchema),
  v.description('SPOE Configuration transactions array'),
)

export type SpoeTransactions = v.InferOutput<typeof SpoeTransactionsSchema>

export const SslCaFileSchema = v.pipe(
  v.partial(v.object({ count: v.string(), file: v.string(), storage_name: v.string() })),
  v.description('A file containing one or more SSL/TLS certificates and keys'),
)

export type SslCaFile = v.InferOutput<typeof SslCaFileSchema>

export const SslCaFilesSchema = v.pipe(
  v.array(SslCaFileSchema),
  v.description('Array of SSL CA files'),
)

export type SslCaFiles = v.InferOutput<typeof SslCaFilesSchema>

export const SslCertificateSchema = v.pipe(
  v.partial(
    v.object({
      algorithm: v.pipe(v.string(), v.metadata({ readOnly: true })),
      authority_key_id: v.pipe(v.string(), v.metadata({ readOnly: true })),
      chain_issuer: v.pipe(v.string(), v.metadata({ readOnly: true })),
      chain_subject: v.pipe(v.string(), v.metadata({ readOnly: true })),
      description: v.pipe(v.string(), v.metadata({ readOnly: true })),
      domains: v.pipe(v.string(), v.metadata({ readOnly: true })),
      file: v.pipe(v.string(), v.metadata({ readOnly: true })),
      ip_addresses: v.pipe(v.string(), v.metadata({ readOnly: true })),
      issuers: v.pipe(v.string(), v.metadata({ readOnly: true })),
      not_after: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      not_before: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      serial: v.string(),
      sha1_finger_print: v.pipe(v.string(), v.metadata({ readOnly: true })),
      sha256_finger_print: v.pipe(v.string(), v.metadata({ readOnly: true })),
      size: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('File size in bytes.'),
        v.metadata({ readOnly: true }),
      ),
      status: v.pipe(
        v.string(),
        v.description('Only set when using the runtime API.'),
        v.metadata({ readOnly: true }),
      ),
      storage_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
      subject: v.pipe(v.string(), v.metadata({ readOnly: true })),
      subject_alternative_names: v.pipe(v.string(), v.metadata({ readOnly: true })),
      subject_key_id: v.pipe(v.string(), v.metadata({ readOnly: true })),
    }),
  ),
  v.description('A file containing one or more SSL/TLS certificates and keys'),
)

export type SslCertificate = v.InferOutput<typeof SslCertificateSchema>

export const SslCertificateIdSchema = v.pipe(
  v.partial(
    v.object({
      certificate_id: v.partial(
        v.object({
          hash_algorithm: v.string(),
          issuer_key_hash: v.string(),
          issuer_name_hash: v.string(),
          serial_number: v.string(),
        }),
      ),
      certificate_id_key: v.string(),
      certificate_path: v.string(),
    }),
  ),
  v.description('SSL Certificate ID'),
)

export type SslCertificateId = v.InferOutput<typeof SslCertificateIdSchema>

export const SslCertificatesSchema = v.pipe(
  v.array(SslCertificateSchema),
  v.description('Array of ssl certificate files'),
)

export type SslCertificates = v.InferOutput<typeof SslCertificatesSchema>

export const SslCrlSchema = v.pipe(
  v.partial(v.object({ description: v.string(), file: v.string(), storage_name: v.string() })),
  v.description('A file containing one or more SSL/TLS CRLs'),
)

export type SslCrl = v.InferOutput<typeof SslCrlSchema>

export const SslCrlEntrySchema = v.pipe(
  v.partial(
    v.object({
      issuer: v.string(),
      last_update: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      next_update: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      revoked_certificates: v.array(
        v.partial(
          v.object({
            revocation_date: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            serial_number: v.string(),
          }),
        ),
      ),
      signature_algorithm: v.string(),
      status: v.string(),
      storage_name: v.string(),
      version: v.string(),
    }),
  ),
  v.description('A certificate revocation list entry.'),
)

export type SslCrlEntry = v.InferOutput<typeof SslCrlEntrySchema>

export const SslCrlEntriesSchema = v.array(SslCrlEntrySchema)

export type SslCrlEntries = v.InferOutput<typeof SslCrlEntriesSchema>

export const SslCrlsSchema = v.pipe(v.array(SslCrlSchema), v.description('Array of ssl crl files'))

export type SslCrls = v.InferOutput<typeof SslCrlsSchema>

export const SslCrtListSchema = v.pipe(
  v.partial(v.object({ file: v.string() })),
  v.description('SSL Crt List file'),
)

export type SslCrtList = v.InferOutput<typeof SslCrtListSchema>

export const SslCrtListEntrySchema = v.pipe(
  v.partial(
    v.object({
      file: v.string(),
      line_number: v.pipe(v.number(), v.integer(), v.minValue(0)),
      sni_filter: v.array(v.string()),
      ssl_bind_config: v.string(),
    }),
  ),
  v.description('SSL Crt List Entry'),
)

export type SslCrtListEntry = v.InferOutput<typeof SslCrtListEntrySchema>

export const SslCrtListEntriesSchema = v.pipe(
  v.array(SslCrtListEntrySchema),
  v.description('Array of SSL Crt List Entry'),
)

export type SslCrtListEntries = v.InferOutput<typeof SslCrtListEntriesSchema>

export const SslCrtListFileSchema = v.pipe(
  v.partial(
    v.object({
      description: v.string(),
      file: v.string(),
      size: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('File size in bytes.'),
      ),
      storage_name: v.string(),
    }),
  ),
  v.description('A file referencing one or more certificates with their configuration.'),
)

export type SslCrtListFile = v.InferOutput<typeof SslCrtListFileSchema>

export const SslCrtListFilesSchema = v.pipe(
  v.array(SslCrtListFileSchema),
  v.description('List of SSL certificate list files (crt-list)'),
)

export type SslCrtListFiles = v.InferOutput<typeof SslCrtListFilesSchema>

export const SslCrtListsSchema = v.pipe(
  v.array(SslCrtListSchema),
  v.description('Array of SSL Crt List'),
)

export type SslCrtLists = v.InferOutput<typeof SslCrtListsSchema>

export const SslOcspResponseSchema = v.pipe(
  v.partial(
    v.object({
      base64_response: v.string(),
      ocsp_response_status: v.string(),
      produced_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      responder_id: v.array(v.string()),
      response_type: v.string(),
      responses: v.partial(
        v.object({
          cert_status: v.string(),
          certificate_id: v.unknown(),
          next_update: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          revocation_reason: v.string(),
          this_update: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
      version: v.string(),
    }),
  ),
  v.description('SSL OCSP Response'),
)

export type SslOcspResponse = v.InferOutput<typeof SslOcspResponseSchema>

export const SslOcspUpdateSchema = v.pipe(
  v.partial(
    v.object({
      cert_id: v.string(),
      failures: v.pipe(v.number(), v.integer()),
      last_update: v.string(),
      last_update_status: v.pipe(v.number(), v.integer()),
      last_update_status_str: v.string(),
      next_update: v.string(),
      path: v.string(),
      successes: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description('SSL OCSP Update'),
)

export type SslOcspUpdate = v.InferOutput<typeof SslOcspUpdateSchema>

export const SslProvidersSchema = v.pipe(
  v.partial(v.object({ providers: v.array(v.string()) })),
  v.description('SSL Providers'),
)

export type SslProviders = v.InferOutput<typeof SslProvidersSchema>

export const StickTableSchema = v.pipe(
  v.partial(
    v.object({
      fields: v.array(
        v.partial(
          v.object({
            field: v.picklist([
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
            idx: v.pipe(v.number(), v.integer()),
            period: v.pipe(v.number(), v.integer()),
            type: v.picklist(['rate', 'counter']),
          }),
        ),
      ),
      name: v.string(),
      size: v.nullable(v.pipe(v.number(), v.integer())),
      type: v.picklist(['ip', 'ipv6', 'integer', 'string', 'binary']),
      used: v.nullable(v.pipe(v.number(), v.integer())),
    }),
  ),
  v.description('Stick Table Information'),
)

export type StickTable = v.InferOutput<typeof StickTableSchema>

export const StickTableEntrySchema = v.pipe(
  v.partial(
    v.object({
      bytes_in_cnt: v.nullable(v.pipe(v.number(), v.integer())),
      bytes_in_rate: v.nullable(v.pipe(v.number(), v.integer())),
      bytes_out_cnt: v.nullable(v.pipe(v.number(), v.integer())),
      bytes_out_rate: v.nullable(v.pipe(v.number(), v.integer())),
      conn_cnt: v.nullable(v.pipe(v.number(), v.integer())),
      conn_cur: v.nullable(v.pipe(v.number(), v.integer())),
      conn_rate: v.nullable(v.pipe(v.number(), v.integer())),
      exp: v.nullable(v.pipe(v.number(), v.integer())),
      glitch_cnt: v.nullable(v.pipe(v.number(), v.integer())),
      glitch_rate: v.nullable(v.pipe(v.number(), v.integer())),
      gpc: v.partial(
        v.object({
          idx: v.pipe(v.number(), v.integer()),
          value: v.nullable(v.pipe(v.number(), v.integer())),
        }),
      ),
      gpc_rate: v.partial(
        v.object({
          idx: v.pipe(v.number(), v.integer()),
          value: v.nullable(v.pipe(v.number(), v.integer())),
        }),
      ),
      gpc0: v.nullable(v.pipe(v.number(), v.integer())),
      gpc0_rate: v.nullable(v.pipe(v.number(), v.integer())),
      gpc1: v.nullable(v.pipe(v.number(), v.integer())),
      gpc1_rate: v.nullable(v.pipe(v.number(), v.integer())),
      gpt: v.partial(
        v.object({
          idx: v.pipe(v.number(), v.integer()),
          value: v.nullable(v.pipe(v.number(), v.integer())),
        }),
      ),
      gpt0: v.nullable(v.pipe(v.number(), v.integer())),
      http_err_cnt: v.nullable(v.pipe(v.number(), v.integer())),
      http_err_rate: v.nullable(v.pipe(v.number(), v.integer())),
      http_fail_cnt: v.nullable(v.pipe(v.number(), v.integer())),
      http_fail_rate: v.nullable(v.pipe(v.number(), v.integer())),
      http_req_cnt: v.nullable(v.pipe(v.number(), v.integer())),
      http_req_rate: v.nullable(v.pipe(v.number(), v.integer())),
      id: v.string(),
      key: v.string(),
      server_id: v.nullable(v.pipe(v.number(), v.integer())),
      sess_cnt: v.nullable(v.pipe(v.number(), v.integer())),
      sess_rate: v.nullable(v.pipe(v.number(), v.integer())),
      use: v.boolean(),
    }),
  ),
  v.description('One entry in stick table'),
)

export type StickTableEntry = v.InferOutput<typeof StickTableEntrySchema>

export const StickTableEntriesSchema = v.pipe(
  v.array(StickTableEntrySchema),
  v.description('Entries of one runtime stick table'),
)

export type StickTableEntries = v.InferOutput<typeof StickTableEntriesSchema>

export const StickTablesSchema = v.pipe(
  v.array(StickTableSchema),
  v.description('Array of runtime stick tables'),
)

export type StickTables = v.InferOutput<typeof StickTablesSchema>

export const TablesSchema = v.pipe(v.array(TableSchema), v.description('HAProxy table array'))

export type Tables = v.InferOutput<typeof TablesSchema>

export const TraceEntrySchema = v.pipe(
  v.object({
    metadata: v.optional(v.record(v.string(), v.object({}))),
    trace: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Trace parameters')),
  }),
  v.description('Configure a trace event'),
)

export type TraceEntry = v.InferOutput<typeof TraceEntrySchema>

export const TraceEntriesSchema = v.pipe(
  v.array(TraceEntrySchema),
  v.description('list of entries in a traces section'),
)

export type TraceEntries = v.InferOutput<typeof TraceEntriesSchema>

export const TracesSchema = v.pipe(
  v.partial(
    v.strictObject({ entries: TraceEntriesSchema, metadata: v.record(v.string(), v.object({})) }),
  ),
  v.description('Trace events configuration'),
)

export type Traces = v.InferOutput<typeof TracesSchema>

export const TransactionSchema = v.pipe(
  v.partial(
    v.object({
      _version: v.pipe(v.number(), v.integer()),
      id: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
      status: v.picklist(['failed', 'outdated', 'in_progress', 'success']),
    }),
  ),
  v.description('HAProxy configuration transaction'),
  v.metadata({
    examples: [{ _version: 2, id: '273e3385-2d0c-4fb1-aa27-93cbb31ff203', status: 'in_progress' }],
  }),
)

export type Transaction = v.InferOutput<typeof TransactionSchema>

export const TransactionsSchema = v.pipe(
  v.array(TransactionSchema),
  v.description('Configuration transactions array'),
)

export type Transactions = v.InferOutput<typeof TransactionsSchema>

export const UserSchema = v.pipe(
  v.object({
    groups: v.optional(v.string()),
    metadata: v.optional(v.record(v.string(), v.object({}))),
    password: v.string(),
    secure_password: v.boolean(),
    username: v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:${}"]+$/)),
  }),
  v.description('HAProxy userlist user'),
)

export type User = v.InferOutput<typeof UserSchema>

export const UserlistBaseSchema = v.pipe(
  v.object({
    metadata: v.optional(v.record(v.string(), v.object({}))),
    name: v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.:]+$/)),
  }),
  v.description('HAProxy configuration of access control'),
)

export type UserlistBase = v.InferOutput<typeof UserlistBaseSchema>

export const UserlistSchema = v.pipe(
  v.intersect([
    UserlistBaseSchema,
    v.partial(
      v.object({
        groups: v.record(v.string(), GroupSchema),
        users: v.record(v.string(), UserSchema),
      }),
    ),
  ]),
  v.description('Userlist with all its children resources'),
)

export type Userlist = v.InferOutput<typeof UserlistSchema>

export const UserlistsSchema = v.pipe(
  v.array(UserlistSchema),
  v.description('HAProxy userlists array'),
)

export type Userlists = v.InferOutput<typeof UserlistsSchema>

export const UsersSchema = v.pipe(
  v.array(UserSchema),
  v.description('HAProxy userlist users array'),
)

export type Users = v.InferOutput<typeof UsersSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const AlreadyExistsResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'The specified resource already exists',
  headers: {
    'Configuration-Version': { description: 'Configuration file version', schema: v.string() },
  },
}
export const BadRequestResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Bad request',
  headers: {
    'Configuration-Version': { description: 'Configuration file version', schema: v.string() },
  },
}
export const DefaultErrorResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'General Error',
  headers: {
    'Configuration-Version': { description: 'Configuration file version', schema: v.string() },
  },
}
export const NotAcceptableResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'The specified resource cannot be handled',
  headers: {
    'Configuration-Version': { description: 'Configuration file version', schema: v.string() },
  },
}
export const NotFoundResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'The specified resource was not found',
  headers: {
    'Configuration-Version': { description: 'Configuration file version', schema: v.string() },
  },
}
export const TooManyRequestsResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Too many open transactions',
  headers: {
    'Configuration-Version': { description: 'Configuration file version', schema: v.string() },
  },
}

export const getHandler = defineHandler({ response: EndpointsSchema })

export const getHealthHandler = defineHandler({ response: HealthSchema })

export const getInfoHandler = defineHandler({ response: InfoSchema })

export const getServiceDiscoveryAwsHandler = defineHandler({ response: AwsRegionsSchema })

export const postServiceDiscoveryAwsHandler = defineHandler({
  json: AwsRegionSchema,
  response: AwsRegionSchema,
})

export const getServiceDiscoveryAwsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: AwsRegionSchema,
})

export const putServiceDiscoveryAwsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: AwsRegionSchema,
  response: AwsRegionSchema,
})

export const deleteServiceDiscoveryAwsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const getServiceDiscoveryConsulHandler = defineHandler({ response: ConsulsSchema })

export const postServiceDiscoveryConsulHandler = defineHandler({
  json: ConsulSchema,
  response: ConsulSchema,
})

export const getServiceDiscoveryConsulIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ConsulSchema,
})

export const putServiceDiscoveryConsulIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: ConsulSchema,
  response: ConsulSchema,
})

export const deleteServiceDiscoveryConsulIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const getServicesHandler = defineHandler({ response: EndpointsSchema })

export const getServicesHaproxyHandler = defineHandler({ response: EndpointsSchema })

export const getServicesHaproxyConfigurationHandler = defineHandler({ response: EndpointsSchema })

export const getServicesHaproxyConfigurationAcmeHandler = defineHandler({
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: AcmeProvidersSchema,
})

export const postServicesHaproxyConfigurationAcmeHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: AcmeProviderSchema,
  response: AcmeProviderSchema,
})

export const getServicesHaproxyConfigurationAcmeNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: AcmeProviderSchema,
})

export const putServicesHaproxyConfigurationAcmeNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: AcmeProviderSchema,
  response: AcmeProviderSchema,
})

export const deleteServicesHaproxyConfigurationAcmeNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getServicesHaproxyConfigurationBackendsHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: BackendsSchema,
})

export const postServicesHaproxyConfigurationBackendsHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: BackendSchema,
  response: BackendSchema,
})

export const getServicesHaproxyConfigurationBackendsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: BackendSchema,
})

export const putServicesHaproxyConfigurationBackendsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: BackendSchema,
  response: BackendSchema,
})

export const deleteServicesHaproxyConfigurationBackendsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getServicesHaproxyConfigurationBackendsParentNameAclsHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.partial(v.object({ acl_name: v.string(), transaction_id: v.string() })),
  response: AclsSchema,
})

export const putServicesHaproxyConfigurationBackendsParentNameAclsHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: AclsSchema,
  response: AclsSchema,
})

export const getServicesHaproxyConfigurationBackendsParentNameAclsIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: AclSchema,
})

export const putServicesHaproxyConfigurationBackendsParentNameAclsIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: AclSchema,
  response: AclSchema,
})

export const postServicesHaproxyConfigurationBackendsParentNameAclsIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: AclSchema,
  response: AclSchema,
})

export const deleteServicesHaproxyConfigurationBackendsParentNameAclsIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getServicesHaproxyConfigurationBackendsParentNameFilterConfigsHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: FilterConfigsSchema,
})

export const putServicesHaproxyConfigurationBackendsParentNameFilterConfigsHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: FilterConfigsSchema,
  response: FilterConfigsSchema,
})

export const getServicesHaproxyConfigurationBackendsParentNameFilterConfigsIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: FilterConfigSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameFilterConfigsIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: FilterConfigSchema,
    response: FilterConfigSchema,
  })

export const postServicesHaproxyConfigurationBackendsParentNameFilterConfigsIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: FilterConfigSchema,
    response: FilterConfigSchema,
  })

export const deleteServicesHaproxyConfigurationBackendsParentNameFilterConfigsIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationBackendsParentNameFilterRulesHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: FilterRulesSchema,
})

export const putServicesHaproxyConfigurationBackendsParentNameFilterRulesHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: FilterRulesSchema,
  response: FilterRulesSchema,
})

export const getServicesHaproxyConfigurationBackendsParentNameFilterRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: FilterRuleSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameFilterRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: FilterRuleSchema,
    response: FilterRuleSchema,
  })

export const postServicesHaproxyConfigurationBackendsParentNameFilterRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: FilterRuleSchema,
    response: FilterRuleSchema,
  })

export const deleteServicesHaproxyConfigurationBackendsParentNameFilterRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationBackendsParentNameFilterSequencesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: FilterSequencesSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameFilterSequencesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: FilterSequencesSchema,
    response: FilterSequencesSchema,
  })

export const getServicesHaproxyConfigurationBackendsParentNameFilterSequencesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: FilterSequenceSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameFilterSequencesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: FilterSequenceSchema,
    response: FilterSequenceSchema,
  })

export const postServicesHaproxyConfigurationBackendsParentNameFilterSequencesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: FilterSequenceSchema,
    response: FilterSequenceSchema,
  })

export const deleteServicesHaproxyConfigurationBackendsParentNameFilterSequencesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationBackendsParentNameFiltersHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: FiltersSchema,
})

export const putServicesHaproxyConfigurationBackendsParentNameFiltersHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: FiltersSchema,
  response: FiltersSchema,
})

export const getServicesHaproxyConfigurationBackendsParentNameFiltersIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: FilterSchema,
})

export const putServicesHaproxyConfigurationBackendsParentNameFiltersIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: FilterSchema,
  response: FilterSchema,
})

export const postServicesHaproxyConfigurationBackendsParentNameFiltersIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: FilterSchema,
  response: FilterSchema,
})

export const deleteServicesHaproxyConfigurationBackendsParentNameFiltersIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRulesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: HttpAfterResponseRulesSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRulesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpAfterResponseRulesSchema,
    response: HttpAfterResponseRulesSchema,
  })

export const getServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: HttpAfterResponseRuleSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpAfterResponseRuleSchema,
    response: HttpAfterResponseRuleSchema,
  })

export const postServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpAfterResponseRuleSchema,
    response: HttpAfterResponseRuleSchema,
  })

export const deleteServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationBackendsParentNameHttpChecksHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: HttpChecksSchema,
})

export const putServicesHaproxyConfigurationBackendsParentNameHttpChecksHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: HttpChecksSchema,
  response: HttpChecksSchema,
})

export const getServicesHaproxyConfigurationBackendsParentNameHttpChecksIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: HttpCheckSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameHttpChecksIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpCheckSchema,
    response: HttpCheckSchema,
  })

export const postServicesHaproxyConfigurationBackendsParentNameHttpChecksIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpCheckSchema,
    response: HttpCheckSchema,
  })

export const deleteServicesHaproxyConfigurationBackendsParentNameHttpChecksIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationBackendsParentNameHttpErrorRulesHandler = defineHandler(
  {
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: HttpErrorRulesSchema,
  },
)

export const putServicesHaproxyConfigurationBackendsParentNameHttpErrorRulesHandler = defineHandler(
  {
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpErrorRulesSchema,
    response: HttpErrorRulesSchema,
  },
)

export const getServicesHaproxyConfigurationBackendsParentNameHttpErrorRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: HttpErrorRuleSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameHttpErrorRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpErrorRuleSchema,
    response: HttpErrorRuleSchema,
  })

export const postServicesHaproxyConfigurationBackendsParentNameHttpErrorRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpErrorRuleSchema,
    response: HttpErrorRuleSchema,
  })

export const deleteServicesHaproxyConfigurationBackendsParentNameHttpErrorRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationBackendsParentNameHttpRequestRulesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: HttpRequestRulesSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameHttpRequestRulesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpRequestRulesSchema,
    response: HttpRequestRulesSchema,
  })

export const getServicesHaproxyConfigurationBackendsParentNameHttpRequestRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: HttpRequestRuleSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameHttpRequestRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpRequestRuleSchema,
    response: HttpRequestRuleSchema,
  })

export const postServicesHaproxyConfigurationBackendsParentNameHttpRequestRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpRequestRuleSchema,
    response: HttpRequestRuleSchema,
  })

export const deleteServicesHaproxyConfigurationBackendsParentNameHttpRequestRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationBackendsParentNameHttpResponseRulesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: HttpResponseRulesSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameHttpResponseRulesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpResponseRulesSchema,
    response: HttpResponseRulesSchema,
  })

export const getServicesHaproxyConfigurationBackendsParentNameHttpResponseRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: HttpResponseRuleSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameHttpResponseRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpResponseRuleSchema,
    response: HttpResponseRuleSchema,
  })

export const postServicesHaproxyConfigurationBackendsParentNameHttpResponseRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpResponseRuleSchema,
    response: HttpResponseRuleSchema,
  })

export const deleteServicesHaproxyConfigurationBackendsParentNameHttpResponseRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationBackendsParentNameLogTargetsHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: LogTargetsSchema,
})

export const putServicesHaproxyConfigurationBackendsParentNameLogTargetsHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: LogTargetsSchema,
  response: LogTargetsSchema,
})

export const getServicesHaproxyConfigurationBackendsParentNameLogTargetsIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: LogTargetSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameLogTargetsIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: LogTargetSchema,
    response: LogTargetSchema,
  })

export const postServicesHaproxyConfigurationBackendsParentNameLogTargetsIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: LogTargetSchema,
    response: LogTargetSchema,
  })

export const deleteServicesHaproxyConfigurationBackendsParentNameLogTargetsIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationBackendsParentNameServerSwitchingRulesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: ServerSwitchingRulesSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameServerSwitchingRulesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: ServerSwitchingRulesSchema,
    response: ServerSwitchingRulesSchema,
  })

export const getServicesHaproxyConfigurationBackendsParentNameServerSwitchingRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: ServerSwitchingRuleSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameServerSwitchingRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: ServerSwitchingRuleSchema,
    response: ServerSwitchingRuleSchema,
  })

export const postServicesHaproxyConfigurationBackendsParentNameServerSwitchingRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: ServerSwitchingRuleSchema,
    response: ServerSwitchingRuleSchema,
  })

export const deleteServicesHaproxyConfigurationBackendsParentNameServerSwitchingRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationBackendsParentNameServerTemplatesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: ServerTemplatesSchema,
  })

export const postServicesHaproxyConfigurationBackendsParentNameServerTemplatesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: ServerTemplateSchema,
    response: ServerTemplateSchema,
  })

export const getServicesHaproxyConfigurationBackendsParentNameServerTemplatesPrefixHandler =
  defineHandler({
    param: v.object({
      prefix: v.string(),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: ServerTemplateSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameServerTemplatesPrefixHandler =
  defineHandler({
    param: v.object({
      prefix: v.string(),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: ServerTemplateSchema,
    response: ServerTemplateSchema,
  })

export const deleteServicesHaproxyConfigurationBackendsParentNameServerTemplatesPrefixHandler =
  defineHandler({
    param: v.object({
      prefix: v.string(),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationBackendsParentNameServersHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: ServersSchema,
})

export const postServicesHaproxyConfigurationBackendsParentNameServersHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: ServerSchema,
  response: ServerSchema,
})

export const getServicesHaproxyConfigurationBackendsParentNameServersNameHandler = defineHandler({
  param: v.object({
    name: v.string(),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: ServerSchema,
})

export const putServicesHaproxyConfigurationBackendsParentNameServersNameHandler = defineHandler({
  param: v.object({
    name: v.string(),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: ServerSchema,
  response: ServerSchema,
})

export const deleteServicesHaproxyConfigurationBackendsParentNameServersNameHandler = defineHandler(
  {
    param: v.object({
      name: v.string(),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  },
)

export const getServicesHaproxyConfigurationBackendsParentNameStickRulesHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: StickRulesSchema,
})

export const putServicesHaproxyConfigurationBackendsParentNameStickRulesHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: StickRulesSchema,
  response: StickRulesSchema,
})

export const getServicesHaproxyConfigurationBackendsParentNameStickRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: StickRuleSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameStickRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: StickRuleSchema,
    response: StickRuleSchema,
  })

export const postServicesHaproxyConfigurationBackendsParentNameStickRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: StickRuleSchema,
    response: StickRuleSchema,
  })

export const deleteServicesHaproxyConfigurationBackendsParentNameStickRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationBackendsParentNameTcpChecksHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: TcpChecksSchema,
})

export const putServicesHaproxyConfigurationBackendsParentNameTcpChecksHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: TcpChecksSchema,
  response: TcpChecksSchema,
})

export const getServicesHaproxyConfigurationBackendsParentNameTcpChecksIndexHandler = defineHandler(
  {
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: TcpCheckSchema,
  },
)

export const putServicesHaproxyConfigurationBackendsParentNameTcpChecksIndexHandler = defineHandler(
  {
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: TcpCheckSchema,
    response: TcpCheckSchema,
  },
)

export const postServicesHaproxyConfigurationBackendsParentNameTcpChecksIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: TcpCheckSchema,
    response: TcpCheckSchema,
  })

export const deleteServicesHaproxyConfigurationBackendsParentNameTcpChecksIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationBackendsParentNameTcpRequestRulesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: TcpRequestRulesSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameTcpRequestRulesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: TcpRequestRulesSchema,
    response: TcpRequestRulesSchema,
  })

export const getServicesHaproxyConfigurationBackendsParentNameTcpRequestRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: TcpRequestRuleSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameTcpRequestRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: TcpRequestRuleSchema,
    response: TcpRequestRuleSchema,
  })

export const postServicesHaproxyConfigurationBackendsParentNameTcpRequestRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: TcpRequestRuleSchema,
    response: TcpRequestRuleSchema,
  })

export const deleteServicesHaproxyConfigurationBackendsParentNameTcpRequestRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationBackendsParentNameTcpResponseRulesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: TcpResponseRulesSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameTcpResponseRulesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: TcpResponseRulesSchema,
    response: TcpResponseRulesSchema,
  })

export const getServicesHaproxyConfigurationBackendsParentNameTcpResponseRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: TcpResponseRuleSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameTcpResponseRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: TcpResponseRuleSchema,
    response: TcpResponseRuleSchema,
  })

export const postServicesHaproxyConfigurationBackendsParentNameTcpResponseRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: TcpResponseRuleSchema,
    response: TcpResponseRuleSchema,
  })

export const deleteServicesHaproxyConfigurationBackendsParentNameTcpResponseRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationCachesHandler = defineHandler({
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: CachesSchema,
})

export const postServicesHaproxyConfigurationCachesHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: CacheSchema,
  response: CacheSchema,
})

export const getServicesHaproxyConfigurationCachesNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: CacheSchema,
})

export const putServicesHaproxyConfigurationCachesNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: CacheSchema,
  response: CacheSchema,
})

export const deleteServicesHaproxyConfigurationCachesNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getServicesHaproxyConfigurationCrtStoresHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: CrtStoresSchema,
})

export const postServicesHaproxyConfigurationCrtStoresHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: CrtStoreSchema,
  response: CrtStoreSchema,
})

export const getServicesHaproxyConfigurationCrtStoresCrtStoreCrtLoadsHandler = defineHandler({
  param: v.object({ crt_store: v.string() }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: CrtLoadsSchema,
})

export const postServicesHaproxyConfigurationCrtStoresCrtStoreCrtLoadsHandler = defineHandler({
  param: v.object({ crt_store: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: CrtLoadSchema,
  response: CrtLoadSchema,
})

export const getServicesHaproxyConfigurationCrtStoresCrtStoreCrtLoadsCertificateHandler =
  defineHandler({
    param: v.object({ crt_store: v.string(), certificate: v.string() }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: CrtLoadSchema,
  })

export const putServicesHaproxyConfigurationCrtStoresCrtStoreCrtLoadsCertificateHandler =
  defineHandler({
    param: v.object({ crt_store: v.string(), certificate: v.string() }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: CrtLoadSchema,
    response: CrtLoadSchema,
  })

export const deleteServicesHaproxyConfigurationCrtStoresCrtStoreCrtLoadsCertificateHandler =
  defineHandler({
    param: v.object({ crt_store: v.string(), certificate: v.string() }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationCrtStoresNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: CrtStoreSchema,
})

export const putServicesHaproxyConfigurationCrtStoresNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: CrtStoreSchema,
  response: CrtStoreSchema,
})

export const deleteServicesHaproxyConfigurationCrtStoresNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getServicesHaproxyConfigurationDefaultsHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: DefaultsSectionsSchema,
})

export const putServicesHaproxyConfigurationDefaultsHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: DefaultsSchema,
  response: DefaultsSchema,
})

export const postServicesHaproxyConfigurationDefaultsHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: DefaultsSchema,
  response: DefaultsSchema,
})

export const getServicesHaproxyConfigurationDefaultsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: DefaultsSchema,
})

export const putServicesHaproxyConfigurationDefaultsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: DefaultsSchema,
  response: DefaultsSchema,
})

export const deleteServicesHaproxyConfigurationDefaultsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getServicesHaproxyConfigurationDefaultsParentNameAclsHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.partial(v.object({ acl_name: v.string(), transaction_id: v.string() })),
  response: AclsSchema,
})

export const putServicesHaproxyConfigurationDefaultsParentNameAclsHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: AclsSchema,
  response: AclsSchema,
})

export const getServicesHaproxyConfigurationDefaultsParentNameAclsIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: AclSchema,
})

export const putServicesHaproxyConfigurationDefaultsParentNameAclsIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: AclSchema,
  response: AclSchema,
})

export const postServicesHaproxyConfigurationDefaultsParentNameAclsIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: AclSchema,
  response: AclSchema,
})

export const deleteServicesHaproxyConfigurationDefaultsParentNameAclsIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getServicesHaproxyConfigurationDefaultsParentNameFilterConfigsHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: FilterConfigsSchema,
})

export const putServicesHaproxyConfigurationDefaultsParentNameFilterConfigsHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: FilterConfigsSchema,
  response: FilterConfigsSchema,
})

export const getServicesHaproxyConfigurationDefaultsParentNameFilterConfigsIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: FilterConfigSchema,
  })

export const putServicesHaproxyConfigurationDefaultsParentNameFilterConfigsIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: FilterConfigSchema,
    response: FilterConfigSchema,
  })

export const postServicesHaproxyConfigurationDefaultsParentNameFilterConfigsIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: FilterConfigSchema,
    response: FilterConfigSchema,
  })

export const deleteServicesHaproxyConfigurationDefaultsParentNameFilterConfigsIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationDefaultsParentNameFilterRulesHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: FilterRulesSchema,
})

export const putServicesHaproxyConfigurationDefaultsParentNameFilterRulesHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: FilterRulesSchema,
  response: FilterRulesSchema,
})

export const getServicesHaproxyConfigurationDefaultsParentNameFilterRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: FilterRuleSchema,
  })

export const putServicesHaproxyConfigurationDefaultsParentNameFilterRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: FilterRuleSchema,
    response: FilterRuleSchema,
  })

export const postServicesHaproxyConfigurationDefaultsParentNameFilterRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: FilterRuleSchema,
    response: FilterRuleSchema,
  })

export const deleteServicesHaproxyConfigurationDefaultsParentNameFilterRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationDefaultsParentNameFilterSequencesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: FilterSequencesSchema,
  })

export const putServicesHaproxyConfigurationDefaultsParentNameFilterSequencesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: FilterSequencesSchema,
    response: FilterSequencesSchema,
  })

export const getServicesHaproxyConfigurationDefaultsParentNameFilterSequencesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: FilterSequenceSchema,
  })

export const putServicesHaproxyConfigurationDefaultsParentNameFilterSequencesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: FilterSequenceSchema,
    response: FilterSequenceSchema,
  })

export const postServicesHaproxyConfigurationDefaultsParentNameFilterSequencesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: FilterSequenceSchema,
    response: FilterSequenceSchema,
  })

export const deleteServicesHaproxyConfigurationDefaultsParentNameFilterSequencesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRulesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: HttpAfterResponseRulesSchema,
  })

export const putServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRulesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpAfterResponseRulesSchema,
    response: HttpAfterResponseRulesSchema,
  })

export const getServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: HttpAfterResponseRuleSchema,
  })

export const putServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpAfterResponseRuleSchema,
    response: HttpAfterResponseRuleSchema,
  })

export const postServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpAfterResponseRuleSchema,
    response: HttpAfterResponseRuleSchema,
  })

export const deleteServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationDefaultsParentNameHttpChecksHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: HttpChecksSchema,
})

export const putServicesHaproxyConfigurationDefaultsParentNameHttpChecksHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: HttpChecksSchema,
  response: HttpChecksSchema,
})

export const getServicesHaproxyConfigurationDefaultsParentNameHttpChecksIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: HttpCheckSchema,
  })

export const putServicesHaproxyConfigurationDefaultsParentNameHttpChecksIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpCheckSchema,
    response: HttpCheckSchema,
  })

export const postServicesHaproxyConfigurationDefaultsParentNameHttpChecksIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpCheckSchema,
    response: HttpCheckSchema,
  })

export const deleteServicesHaproxyConfigurationDefaultsParentNameHttpChecksIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationDefaultsParentNameHttpErrorRulesHandler = defineHandler(
  {
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: HttpErrorRulesSchema,
  },
)

export const putServicesHaproxyConfigurationDefaultsParentNameHttpErrorRulesHandler = defineHandler(
  {
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpErrorRulesSchema,
    response: HttpErrorRulesSchema,
  },
)

export const getServicesHaproxyConfigurationDefaultsParentNameHttpErrorRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: HttpErrorRuleSchema,
  })

export const putServicesHaproxyConfigurationDefaultsParentNameHttpErrorRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpErrorRuleSchema,
    response: HttpErrorRuleSchema,
  })

export const postServicesHaproxyConfigurationDefaultsParentNameHttpErrorRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpErrorRuleSchema,
    response: HttpErrorRuleSchema,
  })

export const deleteServicesHaproxyConfigurationDefaultsParentNameHttpErrorRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationDefaultsParentNameHttpRequestRulesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: HttpRequestRulesSchema,
  })

export const putServicesHaproxyConfigurationDefaultsParentNameHttpRequestRulesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpRequestRulesSchema,
    response: HttpRequestRulesSchema,
  })

export const getServicesHaproxyConfigurationDefaultsParentNameHttpRequestRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: HttpRequestRuleSchema,
  })

export const putServicesHaproxyConfigurationDefaultsParentNameHttpRequestRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpRequestRuleSchema,
    response: HttpRequestRuleSchema,
  })

export const postServicesHaproxyConfigurationDefaultsParentNameHttpRequestRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpRequestRuleSchema,
    response: HttpRequestRuleSchema,
  })

export const deleteServicesHaproxyConfigurationDefaultsParentNameHttpRequestRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationDefaultsParentNameHttpResponseRulesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: HttpResponseRulesSchema,
  })

export const putServicesHaproxyConfigurationDefaultsParentNameHttpResponseRulesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpResponseRulesSchema,
    response: HttpResponseRulesSchema,
  })

export const getServicesHaproxyConfigurationDefaultsParentNameHttpResponseRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: HttpResponseRuleSchema,
  })

export const putServicesHaproxyConfigurationDefaultsParentNameHttpResponseRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpResponseRuleSchema,
    response: HttpResponseRuleSchema,
  })

export const postServicesHaproxyConfigurationDefaultsParentNameHttpResponseRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpResponseRuleSchema,
    response: HttpResponseRuleSchema,
  })

export const deleteServicesHaproxyConfigurationDefaultsParentNameHttpResponseRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationDefaultsParentNameLogTargetsHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: LogTargetsSchema,
})

export const putServicesHaproxyConfigurationDefaultsParentNameLogTargetsHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: LogTargetsSchema,
  response: LogTargetsSchema,
})

export const getServicesHaproxyConfigurationDefaultsParentNameLogTargetsIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: LogTargetSchema,
  })

export const putServicesHaproxyConfigurationDefaultsParentNameLogTargetsIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: LogTargetSchema,
    response: LogTargetSchema,
  })

export const postServicesHaproxyConfigurationDefaultsParentNameLogTargetsIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: LogTargetSchema,
    response: LogTargetSchema,
  })

export const deleteServicesHaproxyConfigurationDefaultsParentNameLogTargetsIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationDefaultsParentNameQuicInitialRulesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: QuicInitialRulesSchema,
  })

export const putServicesHaproxyConfigurationDefaultsParentNameQuicInitialRulesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: QuicInitialRulesSchema,
    response: QuicInitialRulesSchema,
  })

export const getServicesHaproxyConfigurationDefaultsParentNameQuicInitialRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: QuicInitialRuleSchema,
  })

export const putServicesHaproxyConfigurationDefaultsParentNameQuicInitialRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: QuicInitialRuleSchema,
    response: QuicInitialRuleSchema,
  })

export const postServicesHaproxyConfigurationDefaultsParentNameQuicInitialRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: QuicInitialRuleSchema,
    response: QuicInitialRuleSchema,
  })

export const deleteServicesHaproxyConfigurationDefaultsParentNameQuicInitialRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationDefaultsParentNameTcpChecksHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: TcpChecksSchema,
})

export const putServicesHaproxyConfigurationDefaultsParentNameTcpChecksHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: TcpChecksSchema,
  response: TcpChecksSchema,
})

export const getServicesHaproxyConfigurationDefaultsParentNameTcpChecksIndexHandler = defineHandler(
  {
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: TcpCheckSchema,
  },
)

export const putServicesHaproxyConfigurationDefaultsParentNameTcpChecksIndexHandler = defineHandler(
  {
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: TcpCheckSchema,
    response: TcpCheckSchema,
  },
)

export const postServicesHaproxyConfigurationDefaultsParentNameTcpChecksIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: TcpCheckSchema,
    response: TcpCheckSchema,
  })

export const deleteServicesHaproxyConfigurationDefaultsParentNameTcpChecksIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationDefaultsParentNameTcpRequestRulesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: TcpRequestRulesSchema,
  })

export const putServicesHaproxyConfigurationDefaultsParentNameTcpRequestRulesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: TcpRequestRulesSchema,
    response: TcpRequestRulesSchema,
  })

export const getServicesHaproxyConfigurationDefaultsParentNameTcpRequestRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: TcpRequestRuleSchema,
  })

export const putServicesHaproxyConfigurationDefaultsParentNameTcpRequestRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: TcpRequestRuleSchema,
    response: TcpRequestRuleSchema,
  })

export const postServicesHaproxyConfigurationDefaultsParentNameTcpRequestRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: TcpRequestRuleSchema,
    response: TcpRequestRuleSchema,
  })

export const deleteServicesHaproxyConfigurationDefaultsParentNameTcpRequestRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationDefaultsParentNameTcpResponseRulesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: TcpResponseRulesSchema,
  })

export const putServicesHaproxyConfigurationDefaultsParentNameTcpResponseRulesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: TcpResponseRulesSchema,
    response: TcpResponseRulesSchema,
  })

export const getServicesHaproxyConfigurationDefaultsParentNameTcpResponseRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: TcpResponseRuleSchema,
  })

export const putServicesHaproxyConfigurationDefaultsParentNameTcpResponseRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: TcpResponseRuleSchema,
    response: TcpResponseRuleSchema,
  })

export const postServicesHaproxyConfigurationDefaultsParentNameTcpResponseRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: TcpResponseRuleSchema,
    response: TcpResponseRuleSchema,
  })

export const deleteServicesHaproxyConfigurationDefaultsParentNameTcpResponseRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationFcgiAppsHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: FcgiAppsSchema,
})

export const postServicesHaproxyConfigurationFcgiAppsHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: FcgiAppSchema,
  response: FcgiAppSchema,
})

export const getServicesHaproxyConfigurationFcgiAppsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: FcgiAppSchema,
})

export const putServicesHaproxyConfigurationFcgiAppsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: FcgiAppSchema,
  response: FcgiAppSchema,
})

export const deleteServicesHaproxyConfigurationFcgiAppsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getServicesHaproxyConfigurationFcgiAppsParentNameAclsHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.partial(v.object({ acl_name: v.string(), transaction_id: v.string() })),
  response: AclsSchema,
})

export const putServicesHaproxyConfigurationFcgiAppsParentNameAclsHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: AclsSchema,
  response: AclsSchema,
})

export const getServicesHaproxyConfigurationFcgiAppsParentNameAclsIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: AclSchema,
})

export const putServicesHaproxyConfigurationFcgiAppsParentNameAclsIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: AclSchema,
  response: AclSchema,
})

export const postServicesHaproxyConfigurationFcgiAppsParentNameAclsIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: AclSchema,
  response: AclSchema,
})

export const deleteServicesHaproxyConfigurationFcgiAppsParentNameAclsIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getServicesHaproxyConfigurationFrontendsHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: FrontendsSchema,
})

export const postServicesHaproxyConfigurationFrontendsHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: FrontendSchema,
  response: FrontendSchema,
})

export const getServicesHaproxyConfigurationFrontendsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: FrontendSchema,
})

export const putServicesHaproxyConfigurationFrontendsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: FrontendSchema,
  response: FrontendSchema,
})

export const deleteServicesHaproxyConfigurationFrontendsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getServicesHaproxyConfigurationFrontendsParentNameAclsHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.partial(v.object({ acl_name: v.string(), transaction_id: v.string() })),
  response: AclsSchema,
})

export const putServicesHaproxyConfigurationFrontendsParentNameAclsHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: AclsSchema,
  response: AclsSchema,
})

export const getServicesHaproxyConfigurationFrontendsParentNameAclsIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: AclSchema,
})

export const putServicesHaproxyConfigurationFrontendsParentNameAclsIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: AclSchema,
  response: AclSchema,
})

export const postServicesHaproxyConfigurationFrontendsParentNameAclsIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: AclSchema,
  response: AclSchema,
})

export const deleteServicesHaproxyConfigurationFrontendsParentNameAclsIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRulesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: BackendSwitchingRulesSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRulesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: BackendSwitchingRulesSchema,
    response: BackendSwitchingRulesSchema,
  })

export const getServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: BackendSwitchingRuleSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: BackendSwitchingRuleSchema,
    response: BackendSwitchingRuleSchema,
  })

export const postServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: BackendSwitchingRuleSchema,
    response: BackendSwitchingRuleSchema,
  })

export const deleteServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationFrontendsParentNameBindsHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: BindsSchema,
})

export const postServicesHaproxyConfigurationFrontendsParentNameBindsHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: BindSchema,
  response: BindSchema,
})

export const getServicesHaproxyConfigurationFrontendsParentNameBindsNameHandler = defineHandler({
  param: v.object({
    name: v.string(),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: BindSchema,
})

export const putServicesHaproxyConfigurationFrontendsParentNameBindsNameHandler = defineHandler({
  param: v.object({
    name: v.string(),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: BindSchema,
  response: BindSchema,
})

export const deleteServicesHaproxyConfigurationFrontendsParentNameBindsNameHandler = defineHandler({
  param: v.object({
    name: v.string(),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getServicesHaproxyConfigurationFrontendsParentNameCapturesHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: CapturesSchema,
})

export const putServicesHaproxyConfigurationFrontendsParentNameCapturesHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: CapturesSchema,
  response: CapturesSchema,
})

export const getServicesHaproxyConfigurationFrontendsParentNameCapturesIndexHandler = defineHandler(
  {
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: CaptureSchema,
  },
)

export const putServicesHaproxyConfigurationFrontendsParentNameCapturesIndexHandler = defineHandler(
  {
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: CaptureSchema,
    response: CaptureSchema,
  },
)

export const postServicesHaproxyConfigurationFrontendsParentNameCapturesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: CaptureSchema,
    response: CaptureSchema,
  })

export const deleteServicesHaproxyConfigurationFrontendsParentNameCapturesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationFrontendsParentNameFilterConfigsHandler = defineHandler(
  {
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: FilterConfigsSchema,
  },
)

export const putServicesHaproxyConfigurationFrontendsParentNameFilterConfigsHandler = defineHandler(
  {
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: FilterConfigsSchema,
    response: FilterConfigsSchema,
  },
)

export const getServicesHaproxyConfigurationFrontendsParentNameFilterConfigsIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: FilterConfigSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameFilterConfigsIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: FilterConfigSchema,
    response: FilterConfigSchema,
  })

export const postServicesHaproxyConfigurationFrontendsParentNameFilterConfigsIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: FilterConfigSchema,
    response: FilterConfigSchema,
  })

export const deleteServicesHaproxyConfigurationFrontendsParentNameFilterConfigsIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationFrontendsParentNameFilterRulesHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: FilterRulesSchema,
})

export const putServicesHaproxyConfigurationFrontendsParentNameFilterRulesHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: FilterRulesSchema,
  response: FilterRulesSchema,
})

export const getServicesHaproxyConfigurationFrontendsParentNameFilterRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: FilterRuleSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameFilterRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: FilterRuleSchema,
    response: FilterRuleSchema,
  })

export const postServicesHaproxyConfigurationFrontendsParentNameFilterRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: FilterRuleSchema,
    response: FilterRuleSchema,
  })

export const deleteServicesHaproxyConfigurationFrontendsParentNameFilterRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationFrontendsParentNameFilterSequencesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: FilterSequencesSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameFilterSequencesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: FilterSequencesSchema,
    response: FilterSequencesSchema,
  })

export const getServicesHaproxyConfigurationFrontendsParentNameFilterSequencesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: FilterSequenceSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameFilterSequencesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: FilterSequenceSchema,
    response: FilterSequenceSchema,
  })

export const postServicesHaproxyConfigurationFrontendsParentNameFilterSequencesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: FilterSequenceSchema,
    response: FilterSequenceSchema,
  })

export const deleteServicesHaproxyConfigurationFrontendsParentNameFilterSequencesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationFrontendsParentNameFiltersHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: FiltersSchema,
})

export const putServicesHaproxyConfigurationFrontendsParentNameFiltersHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: FiltersSchema,
  response: FiltersSchema,
})

export const getServicesHaproxyConfigurationFrontendsParentNameFiltersIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: FilterSchema,
})

export const putServicesHaproxyConfigurationFrontendsParentNameFiltersIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: FilterSchema,
  response: FilterSchema,
})

export const postServicesHaproxyConfigurationFrontendsParentNameFiltersIndexHandler = defineHandler(
  {
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: FilterSchema,
    response: FilterSchema,
  },
)

export const deleteServicesHaproxyConfigurationFrontendsParentNameFiltersIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationFrontendsParentNameForceBeSwitchesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: ForceBeSwitchesSchema,
  })

export const postServicesHaproxyConfigurationFrontendsParentNameForceBeSwitchesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: ForceBeSwitchSchema,
    response: ForceBeSwitchSchema,
  })

export const getServicesHaproxyConfigurationFrontendsParentNameForceBeSwitchesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: ForceBeSwitchSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameForceBeSwitchesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: ForceBeSwitchSchema,
    response: ForceBeSwitchSchema,
  })

export const deleteServicesHaproxyConfigurationFrontendsParentNameForceBeSwitchesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRulesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: HttpAfterResponseRulesSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRulesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpAfterResponseRulesSchema,
    response: HttpAfterResponseRulesSchema,
  })

export const getServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: HttpAfterResponseRuleSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpAfterResponseRuleSchema,
    response: HttpAfterResponseRuleSchema,
  })

export const postServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpAfterResponseRuleSchema,
    response: HttpAfterResponseRuleSchema,
  })

export const deleteServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationFrontendsParentNameHttpErrorRulesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: HttpErrorRulesSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameHttpErrorRulesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpErrorRulesSchema,
    response: HttpErrorRulesSchema,
  })

export const getServicesHaproxyConfigurationFrontendsParentNameHttpErrorRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: HttpErrorRuleSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameHttpErrorRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpErrorRuleSchema,
    response: HttpErrorRuleSchema,
  })

export const postServicesHaproxyConfigurationFrontendsParentNameHttpErrorRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpErrorRuleSchema,
    response: HttpErrorRuleSchema,
  })

export const deleteServicesHaproxyConfigurationFrontendsParentNameHttpErrorRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationFrontendsParentNameHttpRequestRulesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: HttpRequestRulesSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameHttpRequestRulesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpRequestRulesSchema,
    response: HttpRequestRulesSchema,
  })

export const getServicesHaproxyConfigurationFrontendsParentNameHttpRequestRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: HttpRequestRuleSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameHttpRequestRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpRequestRuleSchema,
    response: HttpRequestRuleSchema,
  })

export const postServicesHaproxyConfigurationFrontendsParentNameHttpRequestRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpRequestRuleSchema,
    response: HttpRequestRuleSchema,
  })

export const deleteServicesHaproxyConfigurationFrontendsParentNameHttpRequestRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationFrontendsParentNameHttpResponseRulesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: HttpResponseRulesSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameHttpResponseRulesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpResponseRulesSchema,
    response: HttpResponseRulesSchema,
  })

export const getServicesHaproxyConfigurationFrontendsParentNameHttpResponseRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: HttpResponseRuleSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameHttpResponseRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpResponseRuleSchema,
    response: HttpResponseRuleSchema,
  })

export const postServicesHaproxyConfigurationFrontendsParentNameHttpResponseRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpResponseRuleSchema,
    response: HttpResponseRuleSchema,
  })

export const deleteServicesHaproxyConfigurationFrontendsParentNameHttpResponseRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationFrontendsParentNameLogTargetsHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: LogTargetsSchema,
})

export const putServicesHaproxyConfigurationFrontendsParentNameLogTargetsHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: LogTargetsSchema,
  response: LogTargetsSchema,
})

export const getServicesHaproxyConfigurationFrontendsParentNameLogTargetsIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: LogTargetSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameLogTargetsIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: LogTargetSchema,
    response: LogTargetSchema,
  })

export const postServicesHaproxyConfigurationFrontendsParentNameLogTargetsIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: LogTargetSchema,
    response: LogTargetSchema,
  })

export const deleteServicesHaproxyConfigurationFrontendsParentNameLogTargetsIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationFrontendsParentNameQuicInitialRulesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: QuicInitialRulesSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameQuicInitialRulesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: QuicInitialRulesSchema,
    response: QuicInitialRulesSchema,
  })

export const getServicesHaproxyConfigurationFrontendsParentNameQuicInitialRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: QuicInitialRuleSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameQuicInitialRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: QuicInitialRuleSchema,
    response: QuicInitialRuleSchema,
  })

export const postServicesHaproxyConfigurationFrontendsParentNameQuicInitialRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: QuicInitialRuleSchema,
    response: QuicInitialRuleSchema,
  })

export const deleteServicesHaproxyConfigurationFrontendsParentNameQuicInitialRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationFrontendsParentNameSslFrontUsesHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: SslFrontUsesSchema,
})

export const postServicesHaproxyConfigurationFrontendsParentNameSslFrontUsesHandler = defineHandler(
  {
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: SslFrontUseSchema,
    response: SslFrontUseSchema,
  },
)

export const getServicesHaproxyConfigurationFrontendsParentNameSslFrontUsesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: SslFrontUseSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameSslFrontUsesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: SslFrontUseSchema,
    response: SslFrontUseSchema,
  })

export const deleteServicesHaproxyConfigurationFrontendsParentNameSslFrontUsesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationFrontendsParentNameTcpRequestRulesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: TcpRequestRulesSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameTcpRequestRulesHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: TcpRequestRulesSchema,
    response: TcpRequestRulesSchema,
  })

export const getServicesHaproxyConfigurationFrontendsParentNameTcpRequestRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: TcpRequestRuleSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameTcpRequestRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: TcpRequestRuleSchema,
    response: TcpRequestRuleSchema,
  })

export const postServicesHaproxyConfigurationFrontendsParentNameTcpRequestRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: TcpRequestRuleSchema,
    response: TcpRequestRuleSchema,
  })

export const deleteServicesHaproxyConfigurationFrontendsParentNameTcpRequestRulesIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationGlobalHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: GlobalSchema,
})

export const putServicesHaproxyConfigurationGlobalHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: GlobalSchema,
  response: GlobalSchema,
})

export const getServicesHaproxyConfigurationGlobalLogTargetsHandler = defineHandler({
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: LogTargetsSchema,
})

export const putServicesHaproxyConfigurationGlobalLogTargetsHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: LogTargetsSchema,
  response: LogTargetsSchema,
})

export const getServicesHaproxyConfigurationGlobalLogTargetsIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: LogTargetSchema,
})

export const putServicesHaproxyConfigurationGlobalLogTargetsIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: LogTargetSchema,
  response: LogTargetSchema,
})

export const postServicesHaproxyConfigurationGlobalLogTargetsIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: LogTargetSchema,
  response: LogTargetSchema,
})

export const deleteServicesHaproxyConfigurationGlobalLogTargetsIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getServicesHaproxyConfigurationGroupsHandler = defineHandler({
  query: v.object({ userlist: v.string(), transaction_id: v.optional(v.string()) }),
  response: GroupsSchema,
})

export const postServicesHaproxyConfigurationGroupsHandler = defineHandler({
  query: v.object({
    userlist: v.string(),
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: GroupSchema,
  response: GroupSchema,
})

export const getServicesHaproxyConfigurationGroupsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({ userlist: v.string(), transaction_id: v.optional(v.string()) }),
  response: GroupSchema,
})

export const putServicesHaproxyConfigurationGroupsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    userlist: v.string(),
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: GroupSchema,
  response: GroupSchema,
})

export const deleteServicesHaproxyConfigurationGroupsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    userlist: v.string(),
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getServicesHaproxyConfigurationHealthchecksHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: HealthChecksSchema,
})

export const postServicesHaproxyConfigurationHealthchecksHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: HealthCheckSchema,
  response: HealthCheckSchema,
})

export const getServicesHaproxyConfigurationHealthchecksNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: HealthCheckSchema,
})

export const putServicesHaproxyConfigurationHealthchecksNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: HealthCheckSchema,
  response: HealthCheckSchema,
})

export const deleteServicesHaproxyConfigurationHealthchecksNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getServicesHaproxyConfigurationHealthchecksParentNameHttpChecksHandler = defineHandler(
  {
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: HttpChecksSchema,
  },
)

export const putServicesHaproxyConfigurationHealthchecksParentNameHttpChecksHandler = defineHandler(
  {
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpChecksSchema,
    response: HttpChecksSchema,
  },
)

export const getServicesHaproxyConfigurationHealthchecksParentNameHttpChecksIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: HttpCheckSchema,
  })

export const putServicesHaproxyConfigurationHealthchecksParentNameHttpChecksIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpCheckSchema,
    response: HttpCheckSchema,
  })

export const postServicesHaproxyConfigurationHealthchecksParentNameHttpChecksIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: HttpCheckSchema,
    response: HttpCheckSchema,
  })

export const deleteServicesHaproxyConfigurationHealthchecksParentNameHttpChecksIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationHealthchecksParentNameTcpChecksHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: TcpChecksSchema,
})

export const putServicesHaproxyConfigurationHealthchecksParentNameTcpChecksHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: TcpChecksSchema,
  response: TcpChecksSchema,
})

export const getServicesHaproxyConfigurationHealthchecksParentNameTcpChecksIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: TcpCheckSchema,
  })

export const putServicesHaproxyConfigurationHealthchecksParentNameTcpChecksIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: TcpCheckSchema,
    response: TcpCheckSchema,
  })

export const postServicesHaproxyConfigurationHealthchecksParentNameTcpChecksIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: TcpCheckSchema,
    response: TcpCheckSchema,
  })

export const deleteServicesHaproxyConfigurationHealthchecksParentNameTcpChecksIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationHttpErrorsSectionsHandler = defineHandler({
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: HttpErrorsSectionsSchema,
})

export const postServicesHaproxyConfigurationHttpErrorsSectionsHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: HttpErrorsSectionSchema,
  response: HttpErrorsSectionSchema,
})

export const getServicesHaproxyConfigurationHttpErrorsSectionsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: HttpErrorsSectionSchema,
})

export const putServicesHaproxyConfigurationHttpErrorsSectionsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: HttpErrorsSectionSchema,
  response: HttpErrorsSectionSchema,
})

export const deleteServicesHaproxyConfigurationHttpErrorsSectionsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getServicesHaproxyConfigurationHttpHardeningsHandler = defineHandler({
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: HttpHardeningsSchema,
})

export const postServicesHaproxyConfigurationHttpHardeningsHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: HttpHardeningSchema,
  response: HttpHardeningSchema,
})

export const getServicesHaproxyConfigurationHttpHardeningsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: HttpHardeningSchema,
})

export const putServicesHaproxyConfigurationHttpHardeningsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: HttpHardeningSchema,
  response: HttpHardeningSchema,
})

export const deleteServicesHaproxyConfigurationHttpHardeningsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getServicesHaproxyConfigurationLogForwardsHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: LogForwardsSchema,
})

export const postServicesHaproxyConfigurationLogForwardsHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: LogForwardSchema,
  response: LogForwardSchema,
})

export const getServicesHaproxyConfigurationLogForwardsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: LogForwardSchema,
})

export const putServicesHaproxyConfigurationLogForwardsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: LogForwardSchema,
  response: LogForwardSchema,
})

export const deleteServicesHaproxyConfigurationLogForwardsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getServicesHaproxyConfigurationLogForwardsParentNameBindsHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: BindsSchema,
})

export const postServicesHaproxyConfigurationLogForwardsParentNameBindsHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: BindSchema,
  response: BindSchema,
})

export const getServicesHaproxyConfigurationLogForwardsParentNameBindsNameHandler = defineHandler({
  param: v.object({
    name: v.string(),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: BindSchema,
})

export const putServicesHaproxyConfigurationLogForwardsParentNameBindsNameHandler = defineHandler({
  param: v.object({
    name: v.string(),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: BindSchema,
  response: BindSchema,
})

export const deleteServicesHaproxyConfigurationLogForwardsParentNameBindsNameHandler =
  defineHandler({
    param: v.object({
      name: v.string(),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationLogForwardsParentNameDgramBindsHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: DgramBindsSchema,
})

export const postServicesHaproxyConfigurationLogForwardsParentNameDgramBindsHandler = defineHandler(
  {
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: DgramBindSchema,
    response: DgramBindSchema,
  },
)

export const getServicesHaproxyConfigurationLogForwardsParentNameDgramBindsNameHandler =
  defineHandler({
    param: v.object({
      name: v.string(),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: DgramBindSchema,
  })

export const putServicesHaproxyConfigurationLogForwardsParentNameDgramBindsNameHandler =
  defineHandler({
    param: v.object({
      name: v.string(),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: DgramBindSchema,
    response: DgramBindSchema,
  })

export const deleteServicesHaproxyConfigurationLogForwardsParentNameDgramBindsNameHandler =
  defineHandler({
    param: v.object({
      name: v.string(),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationLogForwardsParentNameLogTargetsHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: LogTargetsSchema,
})

export const putServicesHaproxyConfigurationLogForwardsParentNameLogTargetsHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: LogTargetsSchema,
  response: LogTargetsSchema,
})

export const getServicesHaproxyConfigurationLogForwardsParentNameLogTargetsIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: LogTargetSchema,
  })

export const putServicesHaproxyConfigurationLogForwardsParentNameLogTargetsIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: LogTargetSchema,
    response: LogTargetSchema,
  })

export const postServicesHaproxyConfigurationLogForwardsParentNameLogTargetsIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: LogTargetSchema,
    response: LogTargetSchema,
  })

export const deleteServicesHaproxyConfigurationLogForwardsParentNameLogTargetsIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationLogProfilesHandler = defineHandler({
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: LogProfilesSchema,
})

export const postServicesHaproxyConfigurationLogProfilesHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: LogProfileSchema,
  response: LogProfileSchema,
})

export const getServicesHaproxyConfigurationLogProfilesNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: LogProfileSchema,
})

export const putServicesHaproxyConfigurationLogProfilesNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: LogProfileSchema,
  response: LogProfileSchema,
})

export const deleteServicesHaproxyConfigurationLogProfilesNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getServicesHaproxyConfigurationLoggersSectionsHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: LoggersSectionsSchema,
})

export const postServicesHaproxyConfigurationLoggersSectionsHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: LoggersSectionSchema,
  response: LoggersSectionSchema,
})

export const getServicesHaproxyConfigurationLoggersSectionsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: LoggersSectionSchema,
})

export const putServicesHaproxyConfigurationLoggersSectionsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: LoggersSectionSchema,
  response: LoggersSectionSchema,
})

export const deleteServicesHaproxyConfigurationLoggersSectionsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getServicesHaproxyConfigurationLoggersSectionsParentNameLogTargetsHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: LogTargetsSchema,
  })

export const putServicesHaproxyConfigurationLoggersSectionsParentNameLogTargetsHandler =
  defineHandler({
    param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: LogTargetsSchema,
    response: LogTargetsSchema,
  })

export const getServicesHaproxyConfigurationLoggersSectionsParentNameLogTargetsIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: LogTargetSchema,
  })

export const putServicesHaproxyConfigurationLoggersSectionsParentNameLogTargetsIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: LogTargetSchema,
    response: LogTargetSchema,
  })

export const postServicesHaproxyConfigurationLoggersSectionsParentNameLogTargetsIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    json: LogTargetSchema,
    response: LogTargetSchema,
  })

export const deleteServicesHaproxyConfigurationLoggersSectionsParentNameLogTargetsIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationMailerEntriesHandler = defineHandler({
  query: v.object({ mailers_section: v.string(), transaction_id: v.optional(v.string()) }),
  response: MailerEntriesSchema,
})

export const postServicesHaproxyConfigurationMailerEntriesHandler = defineHandler({
  query: v.object({
    mailers_section: v.string(),
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: MailerEntrySchema,
  response: MailerEntrySchema,
})

export const getServicesHaproxyConfigurationMailerEntriesNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({ mailers_section: v.string(), transaction_id: v.optional(v.string()) }),
  response: MailerEntrySchema,
})

export const putServicesHaproxyConfigurationMailerEntriesNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    mailers_section: v.string(),
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: MailerEntrySchema,
  response: MailerEntrySchema,
})

export const deleteServicesHaproxyConfigurationMailerEntriesNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    mailers_section: v.string(),
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getServicesHaproxyConfigurationMailersSectionHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: MailersSectionsSchema,
})

export const postServicesHaproxyConfigurationMailersSectionHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: MailersSectionSchema,
  response: MailersSectionSchema,
})

export const getServicesHaproxyConfigurationMailersSectionNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: MailersSectionSchema,
})

export const putServicesHaproxyConfigurationMailersSectionNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: MailersSectionSchema,
  response: MailersSectionSchema,
})

export const deleteServicesHaproxyConfigurationMailersSectionNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getServicesHaproxyConfigurationNameserversHandler = defineHandler({
  query: v.object({ resolver: v.string(), transaction_id: v.optional(v.string()) }),
  response: NameserversSchema,
})

export const postServicesHaproxyConfigurationNameserversHandler = defineHandler({
  query: v.object({
    resolver: v.string(),
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: NameserverSchema,
  response: NameserverSchema,
})

export const getServicesHaproxyConfigurationNameserversNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({ resolver: v.string(), transaction_id: v.optional(v.string()) }),
  response: NameserverSchema,
})

export const putServicesHaproxyConfigurationNameserversNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    resolver: v.string(),
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: NameserverSchema,
  response: NameserverSchema,
})

export const deleteServicesHaproxyConfigurationNameserversNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    resolver: v.string(),
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getServicesHaproxyConfigurationPeerEntriesHandler = defineHandler({
  query: v.object({ peer_section: v.string(), transaction_id: v.optional(v.string()) }),
  response: PeerEntriesSchema,
})

export const postServicesHaproxyConfigurationPeerEntriesHandler = defineHandler({
  query: v.object({
    peer_section: v.string(),
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: PeerEntrySchema,
  response: PeerEntrySchema,
})

export const getServicesHaproxyConfigurationPeerEntriesNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({ peer_section: v.string(), transaction_id: v.optional(v.string()) }),
  response: PeerEntrySchema,
})

export const putServicesHaproxyConfigurationPeerEntriesNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    peer_section: v.string(),
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: PeerEntrySchema,
  response: PeerEntrySchema,
})

export const deleteServicesHaproxyConfigurationPeerEntriesNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    peer_section: v.string(),
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getServicesHaproxyConfigurationPeerSectionHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: PeerSectionsSchema,
})

export const postServicesHaproxyConfigurationPeerSectionHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: PeerSectionSchema,
  response: PeerSectionSchema,
})

export const getServicesHaproxyConfigurationPeerSectionNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: PeerSectionSchema,
})

export const deleteServicesHaproxyConfigurationPeerSectionNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getServicesHaproxyConfigurationPeersParentNameBindsHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: BindsSchema,
})

export const postServicesHaproxyConfigurationPeersParentNameBindsHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: BindSchema,
  response: BindSchema,
})

export const getServicesHaproxyConfigurationPeersParentNameBindsNameHandler = defineHandler({
  param: v.object({
    name: v.string(),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: BindSchema,
})

export const putServicesHaproxyConfigurationPeersParentNameBindsNameHandler = defineHandler({
  param: v.object({
    name: v.string(),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: BindSchema,
  response: BindSchema,
})

export const deleteServicesHaproxyConfigurationPeersParentNameBindsNameHandler = defineHandler({
  param: v.object({
    name: v.string(),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getServicesHaproxyConfigurationPeersParentNameLogTargetsHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: LogTargetsSchema,
})

export const putServicesHaproxyConfigurationPeersParentNameLogTargetsHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: LogTargetsSchema,
  response: LogTargetsSchema,
})

export const getServicesHaproxyConfigurationPeersParentNameLogTargetsIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: LogTargetSchema,
})

export const putServicesHaproxyConfigurationPeersParentNameLogTargetsIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: LogTargetSchema,
  response: LogTargetSchema,
})

export const postServicesHaproxyConfigurationPeersParentNameLogTargetsIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: LogTargetSchema,
  response: LogTargetSchema,
})

export const deleteServicesHaproxyConfigurationPeersParentNameLogTargetsIndexHandler =
  defineHandler({
    param: v.object({
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    }),
    query: v.object({
      transaction_id: v.optional(v.string()),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      force_reload: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  })

export const getServicesHaproxyConfigurationPeersParentNameServersHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: ServersSchema,
})

export const postServicesHaproxyConfigurationPeersParentNameServersHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: ServerSchema,
  response: ServerSchema,
})

export const getServicesHaproxyConfigurationPeersParentNameServersNameHandler = defineHandler({
  param: v.object({
    name: v.string(),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: ServerSchema,
})

export const putServicesHaproxyConfigurationPeersParentNameServersNameHandler = defineHandler({
  param: v.object({
    name: v.string(),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: ServerSchema,
  response: ServerSchema,
})

export const deleteServicesHaproxyConfigurationPeersParentNameServersNameHandler = defineHandler({
  param: v.object({
    name: v.string(),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getServicesHaproxyConfigurationPeersParentNameTablesHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: TablesSchema,
})

export const postServicesHaproxyConfigurationPeersParentNameTablesHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: TableSchema,
  response: TableSchema,
})

export const getServicesHaproxyConfigurationPeersParentNameTablesNameHandler = defineHandler({
  param: v.object({
    name: v.string(),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: TableSchema,
})

export const putServicesHaproxyConfigurationPeersParentNameTablesNameHandler = defineHandler({
  param: v.object({
    name: v.string(),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: TableSchema,
  response: TableSchema,
})

export const deleteServicesHaproxyConfigurationPeersParentNameTablesNameHandler = defineHandler({
  param: v.object({
    name: v.string(),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getServicesHaproxyConfigurationRawHandler = defineHandler({
  query: v.partial(
    v.object({
      transaction_id: v.string(),
      version: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
})

export const postServicesHaproxyConfigurationRawHandler = defineHandler({
  query: v.object({
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    skip_version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    skip_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    only_validate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.partial(v.object({ 'x-runtime-actions': v.string() })),
})

export const getServicesHaproxyConfigurationResolversHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: ResolversSchema,
})

export const postServicesHaproxyConfigurationResolversHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: ResolverSchema,
  response: ResolverSchema,
})

export const getServicesHaproxyConfigurationResolversNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: ResolverSchema,
})

export const putServicesHaproxyConfigurationResolversNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: ResolverSchema,
  response: ResolverSchema,
})

export const deleteServicesHaproxyConfigurationResolversNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getServicesHaproxyConfigurationRingsHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: RingsSchema,
})

export const postServicesHaproxyConfigurationRingsHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: RingSchema,
  response: RingSchema,
})

export const getServicesHaproxyConfigurationRingsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: RingSchema,
})

export const putServicesHaproxyConfigurationRingsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: RingSchema,
  response: RingSchema,
})

export const deleteServicesHaproxyConfigurationRingsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getServicesHaproxyConfigurationRingsParentNameServersHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: ServersSchema,
})

export const postServicesHaproxyConfigurationRingsParentNameServersHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: ServerSchema,
  response: ServerSchema,
})

export const getServicesHaproxyConfigurationRingsParentNameServersNameHandler = defineHandler({
  param: v.object({
    name: v.string(),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: ServerSchema,
})

export const putServicesHaproxyConfigurationRingsParentNameServersNameHandler = defineHandler({
  param: v.object({
    name: v.string(),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: ServerSchema,
  response: ServerSchema,
})

export const deleteServicesHaproxyConfigurationRingsParentNameServersNameHandler = defineHandler({
  param: v.object({
    name: v.string(),
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getServicesHaproxyConfigurationTracesHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: TracesSchema,
})

export const putServicesHaproxyConfigurationTracesHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: TracesSchema,
  response: TracesSchema,
})

export const postServicesHaproxyConfigurationTracesHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: TracesSchema,
  response: TracesSchema,
})

export const deleteServicesHaproxyConfigurationTracesHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const postServicesHaproxyConfigurationTracesEntriesHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: TraceEntrySchema,
  response: TraceEntrySchema,
})

export const deleteServicesHaproxyConfigurationTracesEntriesHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: TraceEntrySchema,
})

export const getServicesHaproxyConfigurationUserlistsHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: UserlistsSchema,
})

export const postServicesHaproxyConfigurationUserlistsHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: UserlistSchema,
  response: UserlistSchema,
})

export const getServicesHaproxyConfigurationUserlistsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    full_section: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: UserlistSchema,
})

export const deleteServicesHaproxyConfigurationUserlistsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getServicesHaproxyConfigurationUsersHandler = defineHandler({
  query: v.object({ userlist: v.string(), transaction_id: v.optional(v.string()) }),
  response: UsersSchema,
})

export const postServicesHaproxyConfigurationUsersHandler = defineHandler({
  query: v.object({
    userlist: v.string(),
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: UserSchema,
  response: UserSchema,
})

export const getServicesHaproxyConfigurationUsersUsernameHandler = defineHandler({
  param: v.object({ username: v.string() }),
  query: v.object({ userlist: v.string(), transaction_id: v.optional(v.string()) }),
  response: UserSchema,
})

export const putServicesHaproxyConfigurationUsersUsernameHandler = defineHandler({
  param: v.object({ username: v.string() }),
  query: v.object({
    userlist: v.string(),
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: UserSchema,
  response: UserSchema,
})

export const deleteServicesHaproxyConfigurationUsersUsernameHandler = defineHandler({
  param: v.object({ username: v.string() }),
  query: v.object({
    userlist: v.string(),
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getServicesHaproxyConfigurationVersionHandler = defineHandler({
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: v.pipe(v.number(), v.integer()),
})

export const getServicesHaproxyReloadsHandler = defineHandler({ response: ReloadsSchema })

export const getServicesHaproxyReloadsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}-\d+$/)) }),
  response: ReloadSchema,
})

export const getServicesHaproxyRuntimeHandler = defineHandler({ response: EndpointsSchema })

export const getServicesHaproxyRuntimeAclsHandler = defineHandler({ response: AclFilesSchema })

export const getServicesHaproxyRuntimeAclsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  response: AclFileSchema,
})

export const getServicesHaproxyRuntimeAclsParentNameEntriesHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  response: AclFilesEntriesSchema,
})

export const putServicesHaproxyRuntimeAclsParentNameEntriesHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  json: AclFilesEntriesSchema,
  response: AclFilesEntriesSchema,
})

export const postServicesHaproxyRuntimeAclsParentNameEntriesHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  json: AclFileEntrySchema,
  response: AclFileEntrySchema,
})

export const getServicesHaproxyRuntimeAclsParentNameEntriesIdHandler = defineHandler({
  param: v.object({
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    id: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  response: AclFileEntrySchema,
})

export const deleteServicesHaproxyRuntimeAclsParentNameEntriesIdHandler = defineHandler({
  param: v.object({
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    id: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
})

export const getServicesHaproxyRuntimeAcmeHandler = defineHandler({ response: AcmeStatusSchema })

export const putServicesHaproxyRuntimeAcmeHandler = defineHandler({
  query: v.object({ certificate: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
})

export const getServicesHaproxyRuntimeBackendsParentNameServersHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  response: RuntimeServersSchema,
})

export const postServicesHaproxyRuntimeBackendsParentNameServersHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  json: RuntimeAddServerSchema,
  response: RuntimeAddServerSchema,
})

export const getServicesHaproxyRuntimeBackendsParentNameServersNameHandler = defineHandler({
  param: v.object({
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  response: RuntimeServerSchema,
})

export const putServicesHaproxyRuntimeBackendsParentNameServersNameHandler = defineHandler({
  param: v.object({
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  json: RuntimeServerSchema,
  response: RuntimeServerSchema,
})

export const deleteServicesHaproxyRuntimeBackendsParentNameServersNameHandler = defineHandler({
  param: v.object({
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
})

export const getServicesHaproxyRuntimeInfoHandler = defineHandler({ response: ProcessInfoSchema })

export const getServicesHaproxyRuntimeMapsHandler = defineHandler({
  query: v.object({
    include_unmanaged: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: MapsSchema,
})

export const getServicesHaproxyRuntimeMapsNameHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  response: MapSchema,
})

export const putServicesHaproxyRuntimeMapsNameHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.object({
    force_sync: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: MapEntriesSchema,
  response: MapEntriesSchema,
})

export const deleteServicesHaproxyRuntimeMapsNameHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.object({
    forceDelete: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    force_sync: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getServicesHaproxyRuntimeMapsParentNameEntriesHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  response: MapEntriesSchema,
})

export const putServicesHaproxyRuntimeMapsParentNameEntriesHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.object({
    force_sync: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: MapEntriesSchema,
  response: MapEntriesSchema,
})

export const postServicesHaproxyRuntimeMapsParentNameEntriesHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.object({
    force_sync: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: MapEntrySchema,
  response: MapEntrySchema,
})

export const getServicesHaproxyRuntimeMapsParentNameEntriesIdHandler = defineHandler({
  param: v.object({
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    id: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  response: MapEntrySchema,
})

export const putServicesHaproxyRuntimeMapsParentNameEntriesIdHandler = defineHandler({
  param: v.object({
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    id: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.object({
    force_sync: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: v.object({ value: v.pipe(v.string(), v.description('Map value')) }),
  response: MapEntrySchema,
})

export const deleteServicesHaproxyRuntimeMapsParentNameEntriesIdHandler = defineHandler({
  param: v.object({
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    id: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
  }),
  query: v.object({
    force_sync: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getServicesHaproxyRuntimeSslCaFilesHandler = defineHandler({
  response: SslCaFilesSchema,
})

export const postServicesHaproxyRuntimeSslCaFilesHandler = defineHandler({
  form: v.object({ file_upload: v.pipe(v.file(), v.description('CA certificate file')) }),
})

export const getServicesHaproxyRuntimeSslCaFilesNameHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  response: SslCaFileSchema,
})

export const putServicesHaproxyRuntimeSslCaFilesNameHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  form: v.object({ file_upload: v.file() }),
})

export const deleteServicesHaproxyRuntimeSslCaFilesNameHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
})

export const postServicesHaproxyRuntimeSslCaFilesNameEntriesHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  form: v.object({ file_upload: v.pipe(v.file(), v.description('Payload of the cert entry')) }),
  response: SslCertificateSchema,
})

export const getServicesHaproxyRuntimeSslCaFilesNameEntriesIndexHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    index: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
    ),
  }),
  response: SslCertificateSchema,
})

export const getServicesHaproxyRuntimeSslCertsHandler = defineHandler({
  response: SslCertificatesSchema,
})

export const postServicesHaproxyRuntimeSslCertsHandler = defineHandler({
  form: v.object({ file_upload: v.pipe(v.file(), v.description('Certificate file')) }),
})

export const getServicesHaproxyRuntimeSslCertsNameHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  response: SslCertificateSchema,
})

export const putServicesHaproxyRuntimeSslCertsNameHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  form: v.object({ file_upload: v.file() }),
})

export const deleteServicesHaproxyRuntimeSslCertsNameHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
})

export const getServicesHaproxyRuntimeSslCrlFilesHandler = defineHandler({
  response: SslCrlsSchema,
})

export const postServicesHaproxyRuntimeSslCrlFilesHandler = defineHandler({
  form: v.object({ file_upload: v.pipe(v.file(), v.description('CRL file')) }),
})

export const getServicesHaproxyRuntimeSslCrlFilesNameHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.partial(
    v.object({
      index: v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
      ),
    }),
  ),
  response: SslCrlEntriesSchema,
})

export const putServicesHaproxyRuntimeSslCrlFilesNameHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  form: v.object({ file_upload: v.pipe(v.file(), v.description('CRL file contents')) }),
})

export const deleteServicesHaproxyRuntimeSslCrlFilesNameHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
})

export const getServicesHaproxyRuntimeSslCrtListsHandler = defineHandler({
  response: SslCrtListsSchema,
})

export const getServicesHaproxyRuntimeSslCrtListsEntriesHandler = defineHandler({
  query: v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  response: SslCrtListEntriesSchema,
})

export const postServicesHaproxyRuntimeSslCrtListsEntriesHandler = defineHandler({
  query: v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  json: SslCrtListEntrySchema,
})

export const deleteServicesHaproxyRuntimeSslCrtListsEntriesHandler = defineHandler({
  query: v.object({
    name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    cert_file: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    line_number: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
      ),
    ),
  }),
})

export const getServicesHaproxyRuntimeStickTablesHandler = defineHandler({
  response: StickTablesSchema,
})

export const getServicesHaproxyRuntimeStickTablesNameHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  response: StickTableSchema,
})

export const getServicesHaproxyRuntimeStickTablesParentNameEntriesHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.partial(
    v.object({
      filter: v.pipe(v.string(), v.regex(/^[^\r\n;#]+$/)),
      key: v.pipe(v.string(), v.regex(/^[^\r\n;#]+$/)),
      count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: StickTableEntriesSchema,
})

export const postServicesHaproxyRuntimeStickTablesParentNameEntriesHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  json: v.object({
    data_type: StickTableEntrySchema,
    key: v.pipe(v.string(), v.regex(/^[^\r\n;#]+$/)),
  }),
})

export const getServicesHaproxySitesHandler = defineHandler({
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: SitesSchema,
})

export const postServicesHaproxySitesHandler = defineHandler({
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: SiteSchema,
  response: SiteSchema,
})

export const getServicesHaproxySitesNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: SiteSchema,
})

export const putServicesHaproxySitesNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: SiteSchema,
  response: SiteSchema,
})

export const deleteServicesHaproxySitesNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    transaction_id: v.optional(v.string()),
    version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getServicesHaproxySpoeHandler = defineHandler({ response: EndpointsSchema })

export const getServicesHaproxySpoeParentNameVersionHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: v.pipe(v.number(), v.integer()),
})

export const getServicesHaproxySpoeSpoeFilesHandler = defineHandler({ response: SpoeFilesSchema })

export const postServicesHaproxySpoeSpoeFilesHandler = defineHandler({
  form: v.partial(
    v.object({ file_upload: v.pipe(v.file(), v.description('The spoe file to upload')) }),
  ),
  response: v.string(),
})

export const getServicesHaproxySpoeSpoeFilesNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: v.partial(v.object({ data: v.string() })),
})

export const deleteServicesHaproxySpoeSpoeFilesNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
})

export const getServicesHaproxySpoeSpoeFilesParentNameScopesHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: SpoeScopesSchema,
})

export const postServicesHaproxySpoeSpoeFilesParentNameScopesHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.partial(
    v.object({
      transaction_id: v.string(),
      version: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  json: SpoeScopeSchema,
  response: SpoeScopeSchema,
})

export const getServicesHaproxySpoeSpoeFilesParentNameScopesNameHandler = defineHandler({
  param: v.object({
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    name: v.string(),
  }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: SpoeScopeSchema,
})

export const deleteServicesHaproxySpoeSpoeFilesParentNameScopesNameHandler = defineHandler({
  param: v.object({
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    name: v.string(),
  }),
  query: v.partial(
    v.object({
      transaction_id: v.string(),
      version: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
})

export const getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameAgentsHandler = defineHandler({
  param: v.object({
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    scope_name: v.string(),
  }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: SpoeAgentsSchema,
})

export const postServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameAgentsHandler = defineHandler(
  {
    param: v.object({
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      scope_name: v.string(),
    }),
    query: v.partial(
      v.object({
        transaction_id: v.string(),
        version: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    json: SpoeAgentSchema,
    response: SpoeAgentSchema,
  },
)

export const getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameAgentsNameHandler =
  defineHandler({
    param: v.object({
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      scope_name: v.string(),
      name: v.string(),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: SpoeAgentSchema,
  })

export const putServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameAgentsNameHandler =
  defineHandler({
    param: v.object({
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      scope_name: v.string(),
      name: v.string(),
    }),
    query: v.partial(
      v.object({
        transaction_id: v.string(),
        version: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    json: SpoeAgentSchema,
    response: SpoeAgentSchema,
  })

export const deleteServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameAgentsNameHandler =
  defineHandler({
    param: v.object({
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      scope_name: v.string(),
      name: v.string(),
    }),
    query: v.partial(
      v.object({
        transaction_id: v.string(),
        version: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  })

export const getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameGroupsHandler = defineHandler({
  param: v.object({
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    scope_name: v.string(),
  }),
  query: v.partial(v.object({ transaction_id: v.string() })),
  response: SpoeGroupsSchema,
})

export const postServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameGroupsHandler = defineHandler(
  {
    param: v.object({
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      scope_name: v.string(),
    }),
    query: v.partial(
      v.object({
        transaction_id: v.string(),
        version: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    json: SpoeGroupSchema,
    response: SpoeGroupSchema,
  },
)

export const getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameGroupsNameHandler =
  defineHandler({
    param: v.object({
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      scope_name: v.string(),
      name: v.string(),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: SpoeGroupSchema,
  })

export const putServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameGroupsNameHandler =
  defineHandler({
    param: v.object({
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      scope_name: v.string(),
      name: v.string(),
    }),
    query: v.partial(
      v.object({
        transaction_id: v.string(),
        version: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    json: SpoeGroupSchema,
    response: SpoeGroupSchema,
  })

export const deleteServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameGroupsNameHandler =
  defineHandler({
    param: v.object({
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      scope_name: v.string(),
      name: v.string(),
    }),
    query: v.partial(
      v.object({
        transaction_id: v.string(),
        version: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  })

export const getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameMessagesHandler =
  defineHandler({
    param: v.object({
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      scope_name: v.string(),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: SpoeMessagesSchema,
  })

export const postServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameMessagesHandler =
  defineHandler({
    param: v.object({
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      scope_name: v.string(),
    }),
    query: v.partial(
      v.object({
        transaction_id: v.string(),
        version: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    json: SpoeMessageSchema,
    response: SpoeMessageSchema,
  })

export const getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameMessagesNameHandler =
  defineHandler({
    param: v.object({
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      scope_name: v.string(),
      name: v.string(),
    }),
    query: v.partial(v.object({ transaction_id: v.string() })),
    response: SpoeMessageSchema,
  })

export const putServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameMessagesNameHandler =
  defineHandler({
    param: v.object({
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      scope_name: v.string(),
      name: v.string(),
    }),
    query: v.partial(
      v.object({
        transaction_id: v.string(),
        version: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    json: SpoeMessageSchema,
    response: SpoeMessageSchema,
  })

export const deleteServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameMessagesNameHandler =
  defineHandler({
    param: v.object({
      parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      scope_name: v.string(),
      name: v.string(),
    }),
    query: v.partial(
      v.object({
        transaction_id: v.string(),
        version: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  })

export const getServicesHaproxySpoeSpoeFilesParentNameTransactionsHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.partial(v.object({ status: v.picklist(['failed', 'in_progress']) })),
  response: SpoeTransactionsSchema,
})

export const postServicesHaproxySpoeSpoeFilesParentNameTransactionsHandler = defineHandler({
  param: v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
  query: v.object({
    version: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: SpoeTransactionSchema,
})

export const getServicesHaproxySpoeSpoeFilesParentNameTransactionsIdHandler = defineHandler({
  param: v.object({
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    id: v.string(),
  }),
  response: SpoeTransactionSchema,
})

export const putServicesHaproxySpoeSpoeFilesParentNameTransactionsIdHandler = defineHandler({
  param: v.object({
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    id: v.string(),
  }),
  query: v.object({
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: SpoeTransactionSchema,
})

export const deleteServicesHaproxySpoeSpoeFilesParentNameTransactionsIdHandler = defineHandler({
  param: v.object({
    parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
    id: v.string(),
  }),
})

export const getServicesHaproxyStatsHandler = defineHandler({ response: EndpointsSchema })

export const getServicesHaproxyStatsNativeHandler = defineHandler({
  query: v.partial(
    v.object({
      type: v.picklist(['frontend', 'backend', 'server']),
      name: v.string(),
      parent: v.string(),
    }),
  ),
  response: NativeStatsSchema,
})

export const getServicesHaproxyStorageHandler = defineHandler({ response: EndpointsSchema })

export const getServicesHaproxyStorageGeneralHandler = defineHandler({
  response: GeneralFilesSchema,
})

export const postServicesHaproxyStorageGeneralHandler = defineHandler({
  form: v.partial(
    v.object({ file_upload: v.pipe(v.file(), v.description('General use file content')) }),
  ),
  response: GeneralFileSchema,
})

export const getServicesHaproxyStorageGeneralNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
})

export const putServicesHaproxyStorageGeneralNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    skip_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  form: v.partial(
    v.object({ file_upload: v.pipe(v.file(), v.description('General use file content')) }),
  ),
})

export const deleteServicesHaproxyStorageGeneralNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
})

export const getServicesHaproxyStorageMapsHandler = defineHandler({ response: MapsSchema })

export const postServicesHaproxyStorageMapsHandler = defineHandler({
  form: v.partial(
    v.object({ file_upload: v.pipe(v.file(), v.description('The map file contents')) }),
  ),
  response: MapSchema,
})

export const getServicesHaproxyStorageMapsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
})

export const putServicesHaproxyStorageMapsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    skip_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const deleteServicesHaproxyStorageMapsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
})

export const getServicesHaproxyStorageSslCertificatesHandler = defineHandler({
  response: SslCertificatesSchema,
})

export const postServicesHaproxyStorageSslCertificatesHandler = defineHandler({
  query: v.object({
    skip_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  form: v.partial(
    v.object({ file_upload: v.pipe(v.file(), v.description('The SSL certificate to upload')) }),
  ),
  response: SslCertificateSchema,
})

export const getServicesHaproxyStorageSslCertificatesNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: SslCertificateSchema,
})

export const putServicesHaproxyStorageSslCertificatesNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    skip_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: SslCertificateSchema,
})

export const deleteServicesHaproxyStorageSslCertificatesNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    skip_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getServicesHaproxyStorageSslCrtListsHandler = defineHandler({
  response: SslCrtListFilesSchema,
})

export const postServicesHaproxyStorageSslCrtListsHandler = defineHandler({
  query: v.object({
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  form: v.partial(
    v.object({ file_upload: v.pipe(v.file(), v.description('The certificate list to upload')) }),
  ),
  response: SslCrtListFileSchema,
})

export const getServicesHaproxyStorageSslCrtListsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
})

export const putServicesHaproxyStorageSslCrtListsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    skip_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: SslCrtListFileSchema,
})

export const deleteServicesHaproxyStorageSslCrtListsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    skip_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getServicesHaproxyStorageSslCrtListsNameEntriesHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: SslCrtListEntriesSchema,
})

export const postServicesHaproxyStorageSslCrtListsNameEntriesHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: SslCrtListEntrySchema,
  response: SslCrtListEntrySchema,
})

export const deleteServicesHaproxyStorageSslCrtListsNameEntriesHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({
    certificate: v.string(),
    line_number: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
    ),
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getServicesHaproxyTransactionsHandler = defineHandler({
  query: v.partial(v.object({ status: v.picklist(['failed', 'in_progress']) })),
  response: TransactionsSchema,
})

export const postServicesHaproxyTransactionsHandler = defineHandler({
  query: v.object({
    version: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: TransactionSchema,
})

export const getServicesHaproxyTransactionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: TransactionSchema,
})

export const putServicesHaproxyTransactionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    force_reload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: TransactionSchema,
})

export const deleteServicesHaproxyTransactionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const getSpecificationHandler = defineHandler({ response: v.object({}) })

export const getSpecificationOpenapiv3Handler = defineHandler({ response: v.object({}) })
