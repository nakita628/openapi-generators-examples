import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AclSchema = z
  .strictObject({
    acl_name: z.string().regex(/^[^\s]+$/),
    criterion: z.string().regex(/^[^\s]+$/),
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    value: z.string().exactOptional(),
  })
  .meta({
    description:
      'The use of Access Control Lists (ACL) provides a flexible solution to perform\ncontent switching and generally to take decisions based on content extracted\nfrom the request, the response or any environmental status.\n',
  })

export type Acl = z.infer<typeof AclSchema>

export const AclFileSchema = z
  .object({
    description: z.string().exactOptional(),
    id: z.string().exactOptional(),
    storage_name: z.string().exactOptional(),
  })
  .meta({ description: 'ACL File' })

export type AclFile = z.infer<typeof AclFileSchema>

export const AclFileEntrySchema = z
  .object({
    id: z.string().meta({ readOnly: true }).exactOptional(),
    value: z.string().exactOptional(),
  })
  .meta({ description: 'One ACL File Entry' })

export type AclFileEntry = z.infer<typeof AclFileEntrySchema>

export const AclFilesSchema = z
  .array(AclFileSchema)
  .meta({ description: 'Array of runtime acl files' })

export type AclFiles = z.infer<typeof AclFilesSchema>

export const AclFilesEntriesSchema = z
  .array(AclFileEntrySchema)
  .meta({ description: 'Array of entries of one runtime acl file' })

export type AclFilesEntries = z.infer<typeof AclFilesEntriesSchema>

export const AclsSchema = z
  .array(AclSchema)
  .meta({ description: 'HAProxy ACL lines array (corresponds to acl directives)' })

export type Acls = z.infer<typeof AclsSchema>

export const AcmeCertificateStatusSchema = z
  .object({
    acme_section: z
      .string()
      .meta({ description: 'ACME section which generated the certificate.' })
      .exactOptional(),
    certificate: z.string().meta({ description: 'Certificate name' }).exactOptional(),
    expiries_in: z
      .string()
      .meta({ description: 'Duration until certificate expiry.' })
      .exactOptional(),
    expiry_date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Certificate expiration date.' })
      .exactOptional(),
    renewal_in: z
      .string()
      .meta({ description: 'Duration until the next planned renewal.' })
      .exactOptional(),
    scheduled_renewal: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Planned date for certificate renewal.' })
      .exactOptional(),
    state: z
      .string()
      .meta({ description: 'State of the ACME task, either "Running" or "Scheduled".' })
      .exactOptional(),
  })
  .meta({ description: 'Status of a single ACME certificate from runtime.' })

export type AcmeCertificateStatus = z.infer<typeof AcmeCertificateStatusSchema>

export const AcmeProviderSchema = z
  .strictObject({
    account_key: z
      .string()
      .meta({ description: 'Path where the the ACME account key is stored' })
      .exactOptional(),
    acme_provider: z
      .string()
      .meta({ description: 'DNS provider for the dns-01 challenge' })
      .exactOptional(),
    acme_vars: z
      .record(z.string(), z.string())
      .meta({ description: 'List of variables passed to the dns-01 provider (typically API keys)' })
      .exactOptional(),
    bits: z
      .int()
      .nullable()
      .meta({
        description:
          'Number of bits used when generating an RSA certificate. Ignored when keytype is ECDSA (curves is used instead).',
      })
      .exactOptional(),
    challenge: z
      .enum(['http-01', 'dns-01', 'dns-persist-01'])
      .meta({ description: 'ACME challenge type.' })
      .exactOptional(),
    challenge_ready: z
      .array(z.enum(['cli', 'dns', 'none']))
      .min(1)
      .max(2)
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'How to wait for the DNS propagation: either wait for a CLI event on\nthe runtime socket (useful with dataplaneapi), or let HAProxy query\nthe DNS TXT record by itself using the default resolvers, or both,\nor none at all.\n',
      })
      .exactOptional(),
    contact: z.string().meta({ description: 'Contact email for the ACME account' }).exactOptional(),
    curves: z.string().meta({ description: 'Curves used with the ECDSA key type' }).exactOptional(),
    directory: z
      .string()
      .regex(/^https:\/\/[^\s]+$/)
      .meta({
        description:
          "URL to the ACME provider's directory. For example:\nhttps://acme-staging-v02.api.letsencrypt.org/directory\n",
      }),
    dns_delay: z
      .int()
      .nullable()
      .meta({ description: 'Delay before the first DNS resolution attempt and between retries.' })
      .exactOptional(),
    dns_timeout: z
      .int()
      .nullable()
      .meta({
        description:
          "Timeout before DNS propagation check fails when using 'dns' in 'challenge_ready'.",
      })
      .exactOptional(),
    eab_key_id: z
      .string()
      .meta({ description: 'Path where the EAB key id is stored' })
      .exactOptional(),
    eab_mac_alg: z
      .enum(['HS256', 'HS384', 'HS512'])
      .meta({ description: 'MAC algorithm used for EAB signing' })
      .exactOptional(),
    eab_mac_key: z
      .string()
      .meta({ description: 'Path where the EAB MAC key is stored' })
      .exactOptional(),
    keytype: z
      .enum(['RSA', 'ECDSA'])
      .meta({ description: 'Type of key to generate' })
      .exactOptional(),
    map: z
      .string()
      .meta({
        description: 'The map which will be used to store the ACME token (key) and thumbprint',
      })
      .exactOptional(),
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    name: z.string().meta({ description: "ACME provider's name" }),
    profile: z
      .string()
      .meta({
        description:
          "Request a specific certificate profile from the CA by including a 'profile'\nfield in the newOrder request (draft-ietf-acme-profiles). Profile names\nare CA-specific short identifiers (e.g. 'classic', 'shortlived').\n",
      })
      .exactOptional(),
    reuse_key: z
      .enum(['enabled', 'disabled'])
      .meta({ description: 'Try to reuse the private key instead of generating a new one.' })
      .exactOptional(),
  })
  .meta({ description: 'Define an ACME provider to generate certificates automatically' })

export type AcmeProvider = z.infer<typeof AcmeProviderSchema>

export const AcmeProvidersSchema = z
  .array(AcmeProviderSchema)
  .meta({ description: 'List of ACME sections.' })

export type AcmeProviders = z.infer<typeof AcmeProvidersSchema>

export const AcmeStatusSchema = z
  .array(AcmeCertificateStatusSchema)
  .meta({ description: 'Status of all the ACME certificates from runtime.' })

export type AcmeStatus = z.infer<typeof AcmeStatusSchema>

export const AwsFiltersSchema = z.object({
  key: z
    .string()
    .meta({
      description:
        'Key to use as filter, using the format specified at https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-instances.html#options',
    }),
  value: z.string().meta({ description: 'Value of the filter to use' }),
})

export type AwsFilters = z.infer<typeof AwsFiltersSchema>

export const AwsRegionSchema = z
  .object({
    access_key_id: z.string().meta({ description: 'AWS Access Key ID.' }).exactOptional(),
    allowlist: z
      .array(AwsFiltersSchema)
      .meta({ description: 'Specify the AWS filters used to filter the EC2 instances to add' })
      .exactOptional(),
    denylist: z
      .array(AwsFiltersSchema)
      .meta({ description: 'Specify the AWS filters used to filter the EC2 instances to ignore' })
      .exactOptional(),
    description: z.string().exactOptional(),
    enabled: z.boolean(),
    id: z
      .string()
      .regex(/^[^\s]+$/)
      .nullable()
      .meta({ description: 'Auto generated ID.', readOnly: true })
      .exactOptional(),
    ipv4_address: z
      .enum(['private', 'public'])
      .meta({
        description:
          'Select which IPv4 address the Service Discovery has to use for the backend server entry',
      }),
    name: z.string(),
    region: z.string(),
    retry_timeout: z
      .int()
      .min(1)
      .meta({
        description: 'Duration in seconds in-between data pulling requests to the AWS region',
      }),
    secret_access_key: z.string().meta({ description: 'AWS Secret Access Key.' }).exactOptional(),
    server_slots_base: z.int().default(10).exactOptional(),
    server_slots_growth_increment: z.int().exactOptional(),
    server_slots_growth_type: z
      .enum(['linear', 'exponential'])
      .default('exponential')
      .exactOptional(),
  })
  .meta({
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
  })

export type AwsRegion = z.infer<typeof AwsRegionSchema>

export const AwsRegionsSchema = z.array(AwsRegionSchema).meta({ description: 'AWS regions array' })

export type AwsRegions = z.infer<typeof AwsRegionsSchema>

export const BalanceSchema = z.object({
  algorithm: z.enum([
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
  hash_expression: z.string().exactOptional(),
  hdr_name: z.string().exactOptional(),
  hdr_use_domain_only: z.boolean().exactOptional(),
  random_draws: z.int().exactOptional(),
  rdp_cookie_name: z
    .string()
    .regex(/^[^\s]+$/)
    .exactOptional(),
  uri_depth: z.int().exactOptional(),
  uri_len: z.int().exactOptional(),
  uri_path_only: z.boolean().exactOptional(),
  uri_whole: z.boolean().exactOptional(),
  url_param: z
    .string()
    .regex(/^[^\s]+$/)
    .exactOptional(),
  url_param_check_post: z.int().exactOptional(),
  url_param_max_wait: z.int().exactOptional(),
})

export type Balance = z.infer<typeof BalanceSchema>

export const CompressionSchema = z.object({
  'algo-req': z.enum(['identity', 'gzip', 'deflate', 'raw-deflate']).exactOptional(),
  algorithms: z.array(z.enum(['identity', 'gzip', 'deflate', 'raw-deflate'])).exactOptional(),
  'algos-res': z.array(z.enum(['identity', 'gzip', 'deflate', 'raw-deflate'])).exactOptional(),
  direction: z.enum(['request', 'response', 'both']).exactOptional(),
  minsize_req: z.int().exactOptional(),
  minsize_res: z.int().exactOptional(),
  offload: z.boolean().exactOptional(),
  types: z.array(z.string()).exactOptional(),
  'types-req': z.array(z.string()).exactOptional(),
  'types-res': z.array(z.string()).exactOptional(),
})

export type Compression = z.infer<typeof CompressionSchema>

export const CookieSchema = z.object({
  attr: z
    .array(
      z.object({
        value: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
      }),
    )
    .exactOptional(),
  domain: z
    .array(
      z.object({
        value: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
      }),
    )
    .exactOptional(),
  dynamic: z.boolean().exactOptional(),
  httponly: z.boolean().exactOptional(),
  indirect: z.boolean().exactOptional(),
  maxidle: z.int().exactOptional(),
  maxlife: z.int().exactOptional(),
  name: z.string().regex(/^[^\s]+$/),
  nocache: z.boolean().exactOptional(),
  postonly: z.boolean().exactOptional(),
  preserve: z.boolean().exactOptional(),
  secure: z.boolean().exactOptional(),
  type: z.enum(['rewrite', 'insert', 'prefix']).exactOptional(),
})

export type Cookie = z.infer<typeof CookieSchema>

export const ServerParamsSchema = z.object({
  'agent-addr': z
    .string()
    .regex(/^[^\s]+$/)
    .exactOptional(),
  'agent-check': z.enum(['enabled', 'disabled']).exactOptional(),
  'agent-inter': z.int().min(0).nullable().exactOptional(),
  'agent-port': z.int().min(1).max(65535).nullable().exactOptional(),
  'agent-send': z.string().exactOptional(),
  allow_0rtt: z.boolean().exactOptional(),
  alpn: z
    .string()
    .regex(/^[^\s]+$/)
    .exactOptional(),
  backup: z.enum(['enabled', 'disabled']).exactOptional(),
  cc: z.string().exactOptional(),
  check: z.enum(['enabled', 'disabled']).exactOptional(),
  'check-pool-conn-name': z
    .string()
    .regex(/^[^\s]+$/)
    .exactOptional(),
  'check-reuse-pool': z.enum(['enabled', 'disabled']).exactOptional(),
  'check-send-proxy': z.enum(['enabled', 'disabled']).exactOptional(),
  'check-sni': z
    .string()
    .regex(/^[^\s]+$/)
    .exactOptional(),
  'check-ssl': z.enum(['enabled', 'disabled']).exactOptional(),
  check_alpn: z
    .string()
    .regex(/^[^\s]+$/)
    .exactOptional(),
  check_proto: z
    .string()
    .regex(/^[^\s]+$/)
    .exactOptional(),
  check_sni_auto: z.enum(['enabled', 'disabled']).exactOptional(),
  check_via_socks4: z.enum(['enabled', 'disabled']).exactOptional(),
  ciphers: z.string().exactOptional(),
  ciphersuites: z.string().exactOptional(),
  client_sigalgs: z.string().exactOptional(),
  cookie: z
    .string()
    .regex(/^[^\s]+$/)
    .exactOptional(),
  crl_file: z.string().exactOptional(),
  curves: z.string().exactOptional(),
  downinter: z.int().min(0).nullable().exactOptional(),
  error_limit: z.int().exactOptional(),
  fall: z.int().nullable().exactOptional(),
  fastinter: z.int().min(0).nullable().exactOptional(),
  force_sslv3: z
    .enum(['enabled', 'disabled'])
    .meta({
      description:
        'This field is deprecated in favor of sslv3, and will be removed in a future release',
    })
    .exactOptional(),
  force_tlsv10: z
    .enum(['enabled', 'disabled'])
    .meta({
      description:
        'This field is deprecated in favor of tlsv10, and will be removed in a future release',
    })
    .exactOptional(),
  force_tlsv11: z
    .enum(['enabled', 'disabled'])
    .meta({
      description:
        'This field is deprecated in favor of tlsv11, and will be removed in a future release',
    })
    .exactOptional(),
  force_tlsv12: z
    .enum(['enabled', 'disabled'])
    .meta({
      description:
        'This field is deprecated in favor of tlsv12, and will be removed in a future release',
    })
    .exactOptional(),
  force_tlsv13: z
    .enum(['enabled', 'disabled'])
    .meta({
      description:
        'This field is deprecated in favor of tlsv13, and will be removed in a future release',
    })
    .exactOptional(),
  guid: z
    .string()
    .regex(/^[A-Za-z0-9-_.:]+$/)
    .exactOptional(),
  hash_key: z
    .string()
    .regex(/^[^\s]+$/)
    .exactOptional(),
  health_check_address: z
    .string()
    .regex(/^[^\s]+$/)
    .exactOptional(),
  health_check_port: z.int().min(1).max(65535).nullable().exactOptional(),
  http_hardening: z
    .string()
    .regex(/^[^\s]+$/)
    .meta({
      description:
        'Name of the http-hardening profile applied to traffic exchanged with this server,\nor "auto" to use no explicit profile.\n',
    })
    .exactOptional(),
  idle_ping: z.int().min(0).nullable().exactOptional(),
  'init-addr': z
    .string()
    .regex(/^[^\s]+$/)
    .nullable()
    .exactOptional(),
  'init-state': z.enum(['fully-up', 'up', 'down', 'fully-down']).exactOptional(),
  inter: z.int().min(0).nullable().exactOptional(),
  ktls: z.enum(['on', 'off']).exactOptional(),
  'log-bufsize': z.int().nullable().exactOptional(),
  log_proto: z.enum(['legacy', 'octet-count']).exactOptional(),
  maintenance: z.enum(['enabled', 'disabled']).exactOptional(),
  max_reuse: z.int().nullable().exactOptional(),
  maxconn: z.int().nullable().exactOptional(),
  maxqueue: z.int().nullable().exactOptional(),
  minconn: z.int().nullable().exactOptional(),
  namespace: z.string().exactOptional(),
  no_sslv3: z
    .enum(['enabled', 'disabled'])
    .meta({
      description:
        'This field is deprecated in favor of sslv3, and will be removed in a future release',
    })
    .exactOptional(),
  no_tlsv10: z
    .enum(['enabled', 'disabled'])
    .meta({
      description:
        'This field is deprecated in favor of tlsv10, and will be removed in a future release',
    })
    .exactOptional(),
  no_tlsv11: z
    .enum(['enabled', 'disabled'])
    .meta({
      description:
        'This field is deprecated in favor of tlsv11, and will be removed in a future release',
    })
    .exactOptional(),
  no_tlsv12: z
    .enum(['enabled', 'disabled'])
    .meta({
      description:
        'This field is deprecated in favor of tlsv12, and will be removed in a future release',
    })
    .exactOptional(),
  no_tlsv13: z
    .enum(['enabled', 'disabled'])
    .meta({
      description:
        'This field is deprecated in favor of force_tlsv13, and will be removed in a future release',
    })
    .exactOptional(),
  no_verifyhost: z.enum(['enabled', 'disabled']).exactOptional(),
  npn: z.string().exactOptional(),
  observe: z.enum(['layer4', 'layer7']).exactOptional(),
  'on-error': z.enum(['fastinter', 'fail-check', 'sudden-death', 'mark-down']).exactOptional(),
  'on-marked-down': z.literal('shutdown-sessions').exactOptional(),
  'on-marked-up': z.literal('shutdown-backup-sessions').exactOptional(),
  pha: z
    .enum(['enabled', 'disabled'])
    .meta({
      description:
        'TLS post-handshake authentication toward the backend. Omitted means unspecified;\nenabled emits "pha", disabled emits "no-pha".\n',
    })
    .exactOptional(),
  pool_conn_name: z
    .string()
    .regex(/^[^\s]+$/)
    .exactOptional(),
  pool_low_conn: z.int().nullable().exactOptional(),
  pool_max_conn: z.int().nullable().exactOptional(),
  pool_purge_delay: z.int().min(0).nullable().exactOptional(),
  proto: z
    .string()
    .regex(/^[^\s]+$/)
    .exactOptional(),
  'proxy-v2-options': z
    .array(
      z.enum([
        'authority',
        'cert-cn',
        'cert-key',
        'cert-sig',
        'crc32c',
        'ssl',
        'ssl-cipher',
        'unique-id',
      ]),
    )
    .exactOptional(),
  'quic-cc-algo': z.enum(['cubic', 'newreno', 'bbr', 'nocc']).exactOptional(),
  quic_cc_algo_max_window: z.int().min(10).max(4194304).nullable().exactOptional(),
  redir: z.string().exactOptional(),
  renegotiate: z
    .enum(['enabled', 'disabled'])
    .meta({ description: 'Toggles the secure renegotiation mechanism for an SSL backend.' })
    .exactOptional(),
  'resolve-net': z
    .string()
    .regex(/^([A-Za-z0-9.:\/]+)(,[A-Za-z0-9.:\/]+)*$/)
    .exactOptional(),
  'resolve-prefer': z.enum(['ipv4', 'ipv6']).exactOptional(),
  resolve_opts: z
    .string()
    .regex(
      /^(allow-dup-ip|ignore-weight|prevent-dup-ip)(,(allow-dup-ip|ignore-weight|prevent-dup-ip))*$/,
    )
    .exactOptional(),
  resolvers: z
    .string()
    .regex(/^[^\s]+$/)
    .exactOptional(),
  rise: z.int().nullable().exactOptional(),
  'send-proxy': z.enum(['enabled', 'disabled']).exactOptional(),
  'send-proxy-v2': z.enum(['enabled', 'disabled']).exactOptional(),
  send_proxy_v2_ssl: z.enum(['enabled', 'disabled']).exactOptional(),
  send_proxy_v2_ssl_cn: z.enum(['enabled', 'disabled']).exactOptional(),
  'set-proxy-v2-tlv-fmt': z.object({ id: z.string(), value: z.string() }).exactOptional(),
  shard: z.int().exactOptional(),
  sigalgs: z.string().exactOptional(),
  slowstart: z.int().min(0).nullable().exactOptional(),
  sni: z
    .string()
    .regex(/^[^\s]+$/)
    .exactOptional(),
  sni_auto: z.enum(['enabled', 'disabled']).exactOptional(),
  socks4: z
    .string()
    .regex(/^[^\s]+$/)
    .exactOptional(),
  source: z.string().exactOptional(),
  ssl: z.enum(['enabled', 'disabled']).exactOptional(),
  ssl_cafile: z
    .string()
    .regex(/^[^\s]+$/)
    .exactOptional(),
  ssl_certificate: z
    .string()
    .regex(/^[^\s]+$/)
    .exactOptional(),
  ssl_max_ver: z.enum(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3']).exactOptional(),
  ssl_min_ver: z.enum(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3']).exactOptional(),
  ssl_reuse: z.enum(['enabled', 'disabled']).exactOptional(),
  sslv3: z.enum(['enabled', 'disabled']).exactOptional(),
  stick: z.enum(['enabled', 'disabled']).exactOptional(),
  'strict-maxconn': z.boolean().exactOptional(),
  tcp_md5sig: z
    .string()
    .regex(/^[^\s]+$/)
    .exactOptional(),
  tcp_ut: z.int().min(0).nullable().exactOptional(),
  tfo: z.enum(['enabled', 'disabled']).exactOptional(),
  tls_tickets: z.enum(['enabled', 'disabled']).exactOptional(),
  tlsv10: z.enum(['enabled', 'disabled']).exactOptional(),
  tlsv11: z.enum(['enabled', 'disabled']).exactOptional(),
  tlsv12: z.enum(['enabled', 'disabled']).exactOptional(),
  tlsv13: z.enum(['enabled', 'disabled']).exactOptional(),
  track: z.string().exactOptional(),
  verify: z.enum(['none', 'required']).exactOptional(),
  verifyhost: z.string().exactOptional(),
  weight: z.int().nullable().exactOptional(),
  ws: z.enum(['auto', 'h1', 'h2']).exactOptional(),
})

export type ServerParams = z.infer<typeof ServerParamsSchema>

export const DefaultServerSchema = ServerParamsSchema

export type DefaultServer = z.infer<typeof DefaultServerSchema>

export const EmailAlertSchema = z
  .object({
    from: z.string().regex(/^\S+@\S+$/),
    level: z
      .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug'])
      .exactOptional(),
    mailers: z.string(),
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    myhostname: z.string().exactOptional(),
    to: z.string().regex(/^\S+@\S+$/),
  })
  .meta({ description: 'Send emails for important log messages.' })

export type EmailAlert = z.infer<typeof EmailAlertSchema>

export const ErrorfileSchema = z.object({
  code: z
    .union([
      z.literal(200),
      z.literal(400),
      z.literal(401),
      z.literal(403),
      z.literal(404),
      z.literal(405),
      z.literal(407),
      z.literal(408),
      z.literal(410),
      z.literal(413),
      z.literal(425),
      z.literal(429),
      z.literal(500),
      z.literal(501),
      z.literal(502),
      z.literal(503),
      z.literal(504),
    ])
    .exactOptional(),
  file: z.string().exactOptional(),
})

export type Errorfile = z.infer<typeof ErrorfileSchema>

export const ErrorfilesSchema = z.object({
  codes: z
    .array(
      z.union([
        z.literal(200),
        z.literal(400),
        z.literal(401),
        z.literal(403),
        z.literal(404),
        z.literal(405),
        z.literal(407),
        z.literal(408),
        z.literal(410),
        z.literal(413),
        z.literal(425),
        z.literal(429),
        z.literal(500),
        z.literal(501),
        z.literal(502),
        z.literal(503),
        z.literal(504),
      ]),
    )
    .exactOptional(),
  metadata: z.record(z.string(), z.object({})).exactOptional(),
  name: z.string().exactOptional(),
})

export type Errorfiles = z.infer<typeof ErrorfilesSchema>

export const ErrorlocSchema = z.object({
  code: z.union([
    z.literal(200),
    z.literal(400),
    z.literal(401),
    z.literal(403),
    z.literal(404),
    z.literal(405),
    z.literal(407),
    z.literal(408),
    z.literal(410),
    z.literal(413),
    z.literal(425),
    z.literal(429),
    z.literal(500),
    z.literal(501),
    z.literal(502),
    z.literal(503),
    z.literal(504),
  ]),
  metadata: z.record(z.string(), z.object({})).exactOptional(),
  url: z.string(),
})

export type Errorloc = z.infer<typeof ErrorlocSchema>

export const ForwardedSchema = z
  .object({
    by: z
      .boolean()
      .meta({ description: 'Adds the by parameter using the local address.' })
      .exactOptional(),
    by_expr: z
      .string()
      .meta({ description: 'Adds the by parameter using the specified log-format expression.' })
      .exactOptional(),
    by_port: z
      .boolean()
      .meta({ description: 'Adds the by parameter port using the local port.' })
      .exactOptional(),
    by_port_expr: z
      .string()
      .meta({
        description: 'Adds the by parameter port using the specified log-format expression.',
      })
      .exactOptional(),
    enabled: z
      .enum(['enabled', 'disabled'])
      .meta({ description: 'Enables or disables insertion of the HTTP Forwarded header field.' }),
    for: z
      .boolean()
      .meta({ description: 'Adds the for parameter using the client address.' })
      .exactOptional(),
    for_expr: z
      .string()
      .meta({ description: 'Adds the for parameter using the specified log-format expression.' })
      .exactOptional(),
    for_port: z
      .boolean()
      .meta({ description: 'Adds the for parameter port using the client port.' })
      .exactOptional(),
    for_port_expr: z
      .string()
      .meta({
        description: 'Adds the for parameter port using the specified log-format expression.',
      })
      .exactOptional(),
    host: z
      .boolean()
      .meta({ description: 'Adds the host parameter using the request authority.' })
      .exactOptional(),
    host_expr: z
      .string()
      .meta({ description: 'Adds the host parameter using the specified log-format expression.' })
      .exactOptional(),
    proto: z
      .boolean()
      .meta({ description: 'Adds the proto parameter using the incoming request protocol.' })
      .exactOptional(),
  })
  .meta({ description: 'Controls insertion of the HTTP Forwarded header field.' })

export type Forwarded = z.infer<typeof ForwardedSchema>

export const ForwardforSchema = z.object({
  enabled: z.literal('enabled'),
  except: z
    .string()
    .regex(/^[^\s]+$/)
    .exactOptional(),
  header: z
    .string()
    .regex(/^[^\s]+$/)
    .exactOptional(),
  ifnone: z.boolean().exactOptional(),
})

export type Forwardfor = z.infer<typeof ForwardforSchema>

export const HashTypeSchema = z.object({
  function: z.enum(['sdbm', 'djb2', 'wt6', 'crc32', 'none']).exactOptional(),
  method: z.enum(['map-based', 'consistent']).exactOptional(),
  modifier: z.literal('avalanche').exactOptional(),
})

export type HashType = z.infer<typeof HashTypeSchema>

export const HttpchkParamsSchema = z.object({
  host: z.string().exactOptional(),
  method: z
    .enum(['HEAD', 'PUT', 'POST', 'GET', 'TRACE', 'PATCH', 'DELETE', 'CONNECT', 'OPTIONS'])
    .exactOptional(),
  uri: z
    .string()
    .regex(/^[^ ]*$/)
    .exactOptional(),
  version: z.string().exactOptional(),
})

export type HttpchkParams = z.infer<typeof HttpchkParamsSchema>

export const MysqlCheckParamsSchema = z.object({
  client_version: z.enum(['pre-41', 'post-41']).exactOptional(),
  username: z.string().exactOptional(),
})

export type MysqlCheckParams = z.infer<typeof MysqlCheckParamsSchema>

export const OriginaltoSchema = z.object({
  enabled: z.literal('enabled'),
  except: z
    .string()
    .regex(/^[^\s]+$/)
    .exactOptional(),
  header: z
    .string()
    .regex(/^[^\s]+$/)
    .exactOptional(),
})

export type Originalto = z.infer<typeof OriginaltoSchema>

export const PersistRuleSchema = z.object({
  rdp_cookie_name: z
    .string()
    .regex(/^[^\s]+$/)
    .exactOptional(),
  type: z.literal('rdp-cookie'),
})

export type PersistRule = z.infer<typeof PersistRuleSchema>

export const PgsqlCheckParamsSchema = z.object({ username: z.string().exactOptional() })

export type PgsqlCheckParams = z.infer<typeof PgsqlCheckParamsSchema>

export const RedispatchSchema = z.object({
  enabled: z.enum(['enabled', 'disabled']),
  interval: z.int().nullable().exactOptional(),
})

export type Redispatch = z.infer<typeof RedispatchSchema>

export const SmtpchkParamsSchema = z.object({
  domain: z.string().exactOptional(),
  hello: z.string().exactOptional(),
})

export type SmtpchkParams = z.infer<typeof SmtpchkParamsSchema>

export const SourceSchema = z.object({
  address: z.string(),
  address_second: z.string().exactOptional(),
  hdr: z.string().exactOptional(),
  interface: z.string().exactOptional(),
  occ: z.string().exactOptional(),
  port: z.int().min(1).max(65535).exactOptional(),
  port_second: z.int().min(1).max(65535).exactOptional(),
  usesrc: z.enum(['address', 'client', 'clientip', 'hdr_ip']).exactOptional(),
})

export type Source = z.infer<typeof SourceSchema>

export const StatsAuthSchema = z.object({ passwd: z.string(), user: z.string() })

export type StatsAuth = z.infer<typeof StatsAuthSchema>

export const StatsHttpRequestSchema = z.object({
  cond: z.string().exactOptional(),
  cond_test: z.string().exactOptional(),
  realm: z.string().exactOptional(),
  type: z.enum(['allow', 'deny', 'auth']),
})

export type StatsHttpRequest = z.infer<typeof StatsHttpRequestSchema>

export const StatsOptionsSchema = z.object({
  stats_admin: z.boolean().exactOptional(),
  stats_admin_cond: z.enum(['if', 'unless']).exactOptional(),
  stats_admin_cond_test: z.string().exactOptional(),
  stats_auths: z.array(StatsAuthSchema).exactOptional(),
  stats_enable: z.boolean().exactOptional(),
  stats_hide_version: z.boolean().exactOptional(),
  stats_http_requests: z.array(StatsHttpRequestSchema).exactOptional(),
  stats_maxconn: z.int().min(1).exactOptional(),
  stats_realm: z.boolean().exactOptional(),
  stats_realm_realm: z.string().nullable().exactOptional(),
  stats_refresh_delay: z.int().min(0).nullable().exactOptional(),
  stats_show_desc: z.string().nullable().exactOptional(),
  stats_show_legends: z.boolean().exactOptional(),
  stats_show_modules: z.boolean().exactOptional(),
  stats_show_node_name: z
    .string()
    .regex(/^[^\s]+$/)
    .nullable()
    .exactOptional(),
  stats_show_version: z.boolean().exactOptional(),
  stats_uri_prefix: z
    .string()
    .regex(/^[^\s]+$/)
    .exactOptional(),
})

export type StatsOptions = z.infer<typeof StatsOptionsSchema>

export const ConfigStickTableSchema = z.object({
  expire: z.int().min(0).nullable().exactOptional(),
  keylen: z.int().nullable().exactOptional(),
  metadata: z.record(z.string(), z.object({})).exactOptional(),
  nopurge: z.boolean().exactOptional(),
  peers: z
    .string()
    .regex(/^[^\s]+$/)
    .exactOptional(),
  recv_only: z.boolean().exactOptional(),
  size: z.int().min(0).nullable().exactOptional(),
  srvkey: z.enum(['addr', 'name']).nullable().exactOptional(),
  store: z
    .string()
    .regex(/^[^\s]+$/)
    .exactOptional(),
  type: z.enum(['ip', 'ipv6', 'integer', 'string', 'binary']).exactOptional(),
  write_to: z
    .string()
    .regex(/^[^\s]+$/)
    .nullable()
    .exactOptional(),
})

export type ConfigStickTable = z.infer<typeof ConfigStickTableSchema>

export const UseSmallBuffersSchema = z
  .object({
    check: z.boolean().exactOptional(),
    enabled: z.enum(['enabled', 'disabled']),
    l7_retries: z.boolean().exactOptional(),
    queue: z.boolean().exactOptional(),
  })
  .meta({ description: 'Enables support for small buffers for the given categories.' })

export type UseSmallBuffers = z.infer<typeof UseSmallBuffersSchema>

export const BackendBaseSchema = z
  .strictObject({
    abortonclose: z.enum(['enabled', 'disabled']).exactOptional(),
    accept_invalid_http_response: z.enum(['enabled', 'disabled']).exactOptional(),
    accept_unsafe_violations_in_http_response: z.enum(['enabled', 'disabled']).exactOptional(),
    adv_check: z
      .enum([
        'httpchk',
        'ldap-check',
        'mysql-check',
        'pgsql-check',
        'redis-check',
        'smtpchk',
        'ssl-hello-chk',
        'tcp-check',
      ])
      .exactOptional(),
    allbackups: z.enum(['enabled', 'disabled']).exactOptional(),
    balance: BalanceSchema.exactOptional(),
    check_timeout: z.int().nullable().exactOptional(),
    checkcache: z.enum(['enabled', 'disabled']).exactOptional(),
    compression: CompressionSchema.exactOptional(),
    connect_timeout: z.int().min(0).nullable().exactOptional(),
    cookie: CookieSchema.exactOptional(),
    default_server: DefaultServerSchema.exactOptional(),
    description: z.string().exactOptional(),
    disabled: z.boolean().exactOptional(),
    dynamic_cookie_key: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    email_alert: EmailAlertSchema.exactOptional(),
    enabled: z.boolean().exactOptional(),
    error_files: z.array(ErrorfileSchema).exactOptional(),
    errorfiles_from_http_errors: z.array(ErrorfilesSchema).exactOptional(),
    errorloc302: ErrorlocSchema.exactOptional(),
    errorloc303: ErrorlocSchema.exactOptional(),
    external_check: z.enum(['enabled', 'disabled']).exactOptional(),
    external_check_command: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    external_check_path: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    force_persist: z
      .object({ cond: z.enum(['if', 'unless']), cond_test: z.string() })
      .meta({
        description:
          'This field is deprecated in favor of force_persist_list, and will be removed in a future release',
      })
      .exactOptional(),
    force_persist_list: z
      .array(z.object({ cond: z.enum(['if', 'unless']), cond_test: z.string() }))
      .exactOptional(),
    forwarded: ForwardedSchema.exactOptional(),
    forwardfor: ForwardforSchema.exactOptional(),
    from: z
      .string()
      .regex(/^[A-Za-z0-9-_.:]+$/)
      .exactOptional(),
    fullconn: z.int().nullable().exactOptional(),
    guid: z
      .string()
      .regex(/^[A-Za-z0-9-_.:]+$/)
      .exactOptional(),
    h1_case_adjust_bogus_server: z.enum(['enabled', 'disabled']).exactOptional(),
    hash_balance_factor: z.int().nullable().exactOptional(),
    hash_preserve_affinity: z.enum(['always', 'maxconn', 'maxqueue']).exactOptional(),
    hash_type: HashTypeSchema.exactOptional(),
    'http-buffer-request': z.enum(['enabled', 'disabled']).exactOptional(),
    'http-drop-request-trailers': z.enum(['enabled', 'disabled']).exactOptional(),
    'http-no-delay': z.enum(['enabled', 'disabled']).exactOptional(),
    http_connection_mode: z
      .enum(['httpclose', 'http-server-close', 'http-keep-alive'])
      .exactOptional(),
    http_keep_alive_timeout: z.int().min(0).nullable().exactOptional(),
    http_pretend_keepalive: z.enum(['enabled', 'disabled']).exactOptional(),
    http_request_timeout: z.int().min(0).nullable().exactOptional(),
    http_restrict_req_hdr_names: z.enum(['preserve', 'delete', 'reject']).exactOptional(),
    http_reuse: z.enum(['aggressive', 'always', 'never', 'safe']).exactOptional(),
    http_send_name_header: z
      .string()
      .nullable()
      .meta({ description: 'The header string to use to send the server name' })
      .exactOptional(),
    httpchk_params: HttpchkParamsSchema.exactOptional(),
    id: z.int().nullable().exactOptional(),
    ignore_persist: z
      .object({ cond: z.enum(['if', 'unless']), cond_test: z.string() })
      .meta({
        description:
          'This field is deprecated in favor of ignore_persist_list, and will be removed in a future release',
      })
      .exactOptional(),
    ignore_persist_list: z
      .array(z.object({ cond: z.enum(['if', 'unless']), cond_test: z.string() }))
      .exactOptional(),
    independent_streams: z.enum(['enabled', 'disabled']).exactOptional(),
    load_server_state_from_file: z.enum(['global', 'local', 'none']).exactOptional(),
    log_health_checks: z.enum(['enabled', 'disabled']).exactOptional(),
    log_tag: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    max_keep_alive_queue: z.int().nullable().exactOptional(),
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    mode: z.enum(['http', 'tcp', 'log']).exactOptional(),
    mysql_check_params: MysqlCheckParamsSchema.exactOptional(),
    name: z.string().regex(/^[A-Za-z0-9-_.:]+$/),
    nolinger: z.enum(['enabled', 'disabled']).exactOptional(),
    originalto: OriginaltoSchema.exactOptional(),
    persist: z.enum(['enabled', 'disabled']).exactOptional(),
    persist_rule: PersistRuleSchema.exactOptional(),
    pgsql_check_params: PgsqlCheckParamsSchema.exactOptional(),
    prefer_last_server: z.enum(['enabled', 'disabled']).exactOptional(),
    queue_timeout: z.int().min(0).nullable().exactOptional(),
    redispatch: RedispatchSchema.exactOptional(),
    retries: z.int().nullable().exactOptional(),
    retry_on: z.string().exactOptional(),
    server_fin_timeout: z.int().min(0).nullable().exactOptional(),
    server_state_file_name: z.string().exactOptional(),
    server_timeout: z.int().min(0).nullable().exactOptional(),
    smtpchk_params: SmtpchkParamsSchema.exactOptional(),
    source: SourceSchema.exactOptional(),
    splice_auto: z.enum(['enabled', 'disabled']).exactOptional(),
    splice_request: z.enum(['enabled', 'disabled']).exactOptional(),
    splice_response: z.enum(['enabled', 'disabled']).exactOptional(),
    spop_check: z.enum(['enabled', 'disabled']).exactOptional(),
    srvtcpka: z.enum(['enabled', 'disabled']).exactOptional(),
    srvtcpka_cnt: z.int().nullable().exactOptional(),
    srvtcpka_idle: z.int().nullable().exactOptional(),
    srvtcpka_intvl: z.int().nullable().exactOptional(),
    stats_options: StatsOptionsSchema.exactOptional(),
    stick_table: ConfigStickTableSchema.exactOptional(),
    tarpit_timeout: z.int().min(0).nullable().exactOptional(),
    tcp_smart_connect: z.enum(['enabled', 'disabled']).exactOptional(),
    tcpka: z.enum(['enabled', 'disabled']).exactOptional(),
    transparent: z.enum(['enabled', 'disabled']).exactOptional(),
    tunnel_timeout: z.int().min(0).nullable().exactOptional(),
    use_fcgi_app: z.string().exactOptional(),
    use_small_buffers: UseSmallBuffersSchema.exactOptional(),
  })
  .meta({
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
  })

export type BackendBase = z.infer<typeof BackendBaseSchema>

export const FilterConfigSchema = z
  .strictObject({
    class: z.enum([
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
    default_limit: z
      .int()
      .meta({
        description:
          'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
      })
      .exactOptional(),
    default_period: z
      .int()
      .meta({
        description:
          'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
      })
      .exactOptional(),
    enabled: z.boolean().exactOptional(),
    id: z
      .string()
      .regex(/^[A-Za-z0-9._-]+$/)
      .meta({
        description:
          'Filter instance identifier. Required by trace, spoe, cache-store, fcgi,\nbandwidth limitation and lua classes. It is the cache name for cache-store,\nthe FCGI application name for fcgi and the registered Lua filter name for lua.',
      })
      .exactOptional(),
    key: z
      .string()
      .meta({
        description:
          'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
      })
      .exactOptional(),
    limit: z
      .int()
      .meta({
        description:
          'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
      })
      .exactOptional(),
    lua_args: z
      .array(z.string())
      .meta({
        description:
          'Arguments passed to the filter registered as lua.<id>. Their meaning is\ndefined by the Lua script.',
      })
      .exactOptional(),
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    min_size: z
      .int()
      .meta({
        description:
          'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
      })
      .exactOptional(),
    spoe_config: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    spoe_engine: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    table: z
      .string()
      .meta({
        description:
          'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
      })
      .exactOptional(),
    trace_hexdump: z.boolean().exactOptional(),
    trace_max_fwd: z.int().nullable().exactOptional(),
    trace_quiet: z.boolean().exactOptional(),
    trace_rnd_forwarding: z.boolean().exactOptional(),
    trace_rnd_parsing: z.boolean().exactOptional(),
  })
  .meta({
    description: 'HAProxy filter instance configuration',
    examples: [{ class: 'trace', id: 'name', trace_rnd_parsing: true }],
  })

export type FilterConfig = z.infer<typeof FilterConfigSchema>

export const FilterConfigsSchema = z
  .array(FilterConfigSchema)
  .meta({
    description: 'HAProxy filter configurations array (corresponds to filter-config directive)',
  })

export type FilterConfigs = z.infer<typeof FilterConfigsSchema>

export const FilterSchema = z
  .strictObject({
    app_name: z
      .string()
      .regex(/^[^\s]+$/)
      .meta({ description: 'Name of the fcgi-app section this filter will use.' })
      .exactOptional(),
    bandwidth_limit_name: z
      .string()
      .regex(/^[^\s]+$/)
      .meta({
        description:
          "Filter name that will be used by 'set-bandwidth-limit' actions to reference a specific bandwidth limitation filter",
      })
      .exactOptional(),
    cache_name: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    default_limit: z
      .int()
      .meta({
        description:
          'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
      })
      .exactOptional(),
    default_period: z
      .int()
      .meta({
        description:
          'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
      })
      .exactOptional(),
    key: z
      .string()
      .meta({
        description:
          'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
      })
      .exactOptional(),
    limit: z
      .int()
      .meta({
        description:
          'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
      })
      .exactOptional(),
    lua_args: z
      .array(z.string())
      .meta({ description: 'Optional arguments passed to the Lua filter constructor.' })
      .exactOptional(),
    lua_name: z
      .string()
      .regex(/^[^\s]+$/)
      .meta({
        description:
          "Name of the Lua filter as registered by core.register_filter(), used in the 'filter lua.<name>' directive.",
      })
      .exactOptional(),
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    min_size: z
      .int()
      .meta({
        description:
          'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
      })
      .exactOptional(),
    spoe_config: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    spoe_engine: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    table: z
      .string()
      .meta({
        description:
          'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
      })
      .exactOptional(),
    trace_hexdump: z.boolean().exactOptional(),
    trace_max_fwd: z.int().nullable().exactOptional(),
    trace_name: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    trace_quiet: z.boolean().exactOptional(),
    trace_rnd_forwarding: z.boolean().exactOptional(),
    trace_rnd_parsing: z.boolean().exactOptional(),
    type: z.enum([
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
  })
  .meta({
    description: 'HAProxy filters',
    examples: [{ trace_name: 'name', trace_rnd_parsing: true, type: 'trace' }],
  })

export type Filter = z.infer<typeof FilterSchema>

export const FiltersSchema = z
  .array(FilterSchema)
  .meta({ description: 'HAProxy filters array (corresponds to filter directive)' })

export type Filters = z.infer<typeof FiltersSchema>

export const FilterSelectorSchema = z
  .strictObject({
    class: z.string().regex(/^[A-Za-z0-9._-]+$/),
    id: z
      .string()
      .regex(/^[A-Za-z0-9._-]+$/)
      .meta({
        description:
          'Filter instance identifier. Required by trace, spoe, cache-store, fcgi,\nbandwidth limitation and lua classes.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Filter class or class/instance reference' })

export type FilterSelector = z.infer<typeof FilterSelectorSchema>

export const FilterRuleSchema = z
  .strictObject({
    filters: z.array(FilterSelectorSchema).min(1),
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    type: z.enum(['enable', 'disable']),
  })
  .meta({
    description: 'Ordered filter enable or disable operation',
    examples: [{ filters: [{ class: 'trace', id: 'A' }, { class: 'trace' }], type: 'enable' }],
  })

export type FilterRule = z.infer<typeof FilterRuleSchema>

export const FilterRulesSchema = z
  .array(FilterRuleSchema)
  .meta({
    description:
      'HAProxy filter enable/disable rules array (corresponds to filter-enable and filter-disable directives)',
  })

export type FilterRules = z.infer<typeof FilterRulesSchema>

export const FilterSequenceRuleSchema = z.strictObject({
  direction: z.enum(['before', 'after']),
  instance: FilterSelectorSchema,
  target: FilterSelectorSchema,
})

export type FilterSequenceRule = z.infer<typeof FilterSequenceRuleSchema>

export const FilterSequenceSchema = z
  .strictObject({
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    rules: z.array(FilterSequenceRuleSchema).min(1),
    side: z.enum(['global', 'request', 'response']),
  })
  .meta({
    description: 'Ordered filter sequence rule line',
    examples: [
      { rules: [{ direction: 'before', instance: 'trace/A', target: 'trace/B' }], side: 'request' },
    ],
  })

export type FilterSequence = z.infer<typeof FilterSequenceSchema>

export const FilterSequencesSchema = z
  .array(FilterSequenceSchema)
  .meta({
    description: 'HAProxy filter sequence lines array (corresponds to filter-sequence directive)',
  })

export type FilterSequences = z.infer<typeof FilterSequencesSchema>

export const HttpAfterResponseRuleSchema = z
  .strictObject({
    acl_file: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    acl_keyfmt: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    capture_id: z.int().nullable().exactOptional(),
    capture_len: z.int().exactOptional(),
    capture_sample: z
      .string()
      .regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)
      .exactOptional(),
    cond: z.enum(['if', 'unless']).exactOptional(),
    cond_test: z.string().exactOptional(),
    hdr_expr: z.string().exactOptional(),
    hdr_format: z.string().exactOptional(),
    hdr_match: z.string().exactOptional(),
    hdr_method: z.string().exactOptional(),
    hdr_name: z.string().exactOptional(),
    hdr_prefix: z.string().exactOptional(),
    log_level: z
      .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent'])
      .exactOptional(),
    log_profile: z.string().exactOptional(),
    loggers: z
      .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
      .meta({
        description: 'Names of the loggers sections to log to instead of the loggers of the proxy.',
      })
      .exactOptional(),
    map_file: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    map_keyfmt: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    map_valuefmt: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    sc_expr: z.string().exactOptional(),
    sc_id: z.int().exactOptional(),
    sc_idx: z.int().exactOptional(),
    sc_int: z.int().nullable().exactOptional(),
    status: z.int().min(100).max(999).exactOptional(),
    status_reason: z.string().exactOptional(),
    strict_mode: z.enum(['on', 'off']).exactOptional(),
    type: z.enum([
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
    var_expr: z.string().exactOptional(),
    var_format: z.string().exactOptional(),
    var_name: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    var_scope: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
  })
  .meta({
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
  })

export type HttpAfterResponseRule = z.infer<typeof HttpAfterResponseRuleSchema>

export const HttpAfterResponseRulesSchema = z
  .array(HttpAfterResponseRuleSchema)
  .meta({
    description:
      'HAProxy HTTP after response rules array (corresponds to http-after-response directives)',
  })

export type HttpAfterResponseRules = z.infer<typeof HttpAfterResponseRulesSchema>

export const ReturnHeaderSchema = z.object({ fmt: z.string(), name: z.string() })

export type ReturnHeader = z.infer<typeof ReturnHeaderSchema>

export const HttpCheckSchema = z.object({
  addr: z
    .string()
    .regex(/^[^\s]+$/)
    .exactOptional(),
  alpn: z
    .string()
    .regex(/^[^\s]+$/)
    .exactOptional(),
  body: z.string().exactOptional(),
  body_log_format: z.string().exactOptional(),
  check_comment: z.string().exactOptional(),
  default: z.boolean().exactOptional(),
  error_status: z.enum(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON']).exactOptional(),
  exclamation_mark: z.boolean().exactOptional(),
  headers: z.array(ReturnHeaderSchema).exactOptional(),
  linger: z.boolean().exactOptional(),
  match: z.enum(['status', 'rstatus', 'hdr', 'fhdr', 'string', 'rstring']).exactOptional(),
  metadata: z.record(z.string(), z.object({})).exactOptional(),
  method: z
    .enum(['HEAD', 'PUT', 'POST', 'GET', 'TRACE', 'PATCH', 'DELETE', 'CONNECT', 'OPTIONS'])
    .exactOptional(),
  min_recv: z.int().nullable().exactOptional(),
  ok_status: z.enum(['L7OK', 'L7OKC', 'L6OK', 'L4OK']).exactOptional(),
  on_error: z.string().exactOptional(),
  on_success: z.string().exactOptional(),
  pattern: z.string().exactOptional(),
  port: z.int().min(1).max(65535).nullable().exactOptional(),
  port_string: z.string().exactOptional(),
  proto: z.string().exactOptional(),
  send_proxy: z.boolean().exactOptional(),
  sni: z.string().exactOptional(),
  ssl: z.boolean().exactOptional(),
  'status-code': z.string().exactOptional(),
  tout_status: z.enum(['L7TOUT', 'L6TOUT', 'L4TOUT']).exactOptional(),
  type: z.enum([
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
  uri: z.string().exactOptional(),
  uri_log_format: z.string().exactOptional(),
  var_expr: z.string().exactOptional(),
  var_format: z.string().exactOptional(),
  var_name: z
    .string()
    .regex(/^[^\s]+$/)
    .exactOptional(),
  var_scope: z
    .string()
    .regex(/^[^\s]+$/)
    .exactOptional(),
  version: z.string().exactOptional(),
  via_socks4: z.boolean().exactOptional(),
})

export type HttpCheck = z.infer<typeof HttpCheckSchema>

export const HttpChecksSchema = z.array(HttpCheckSchema)

export type HttpChecks = z.infer<typeof HttpChecksSchema>

export const HttpErrorRuleSchema = z
  .strictObject({
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    return_content: z.string().exactOptional(),
    return_content_format: z
      .enum([
        'default-errorfiles',
        'errorfile',
        'errorfiles',
        'file',
        'lf-file',
        'string',
        'lf-string',
      ])
      .exactOptional(),
    return_content_type: z.string().nullable().exactOptional(),
    return_hdrs: z.array(ReturnHeaderSchema).exactOptional(),
    status: z.union([
      z.literal(200),
      z.literal(400),
      z.literal(401),
      z.literal(403),
      z.literal(404),
      z.literal(405),
      z.literal(407),
      z.literal(408),
      z.literal(410),
      z.literal(413),
      z.literal(425),
      z.literal(429),
      z.literal(500),
      z.literal(501),
      z.literal(502),
      z.literal(503),
      z.literal(504),
    ]),
    type: z.literal('status'),
  })
  .meta({
    description: 'HAProxy HTTP error rule configuration (corresponds to http-error directives)',
    examples: [{ index: 0, status: 425, type: 'status' }],
  })

export type HttpErrorRule = z.infer<typeof HttpErrorRuleSchema>

export const HttpErrorRulesSchema = z
  .array(HttpErrorRuleSchema)
  .meta({ description: 'HAProxy HTTP error rules array (corresponds to http-error directives)' })

export type HttpErrorRules = z.infer<typeof HttpErrorRulesSchema>

export const HttpRequestRuleSchema = z
  .strictObject({
    acl_file: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    acl_keyfmt: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    auth_realm: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    bandwidth_limit_limit: z.string().exactOptional(),
    bandwidth_limit_name: z.string().exactOptional(),
    bandwidth_limit_period: z.string().exactOptional(),
    cache_name: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    capture_id: z.int().nullable().exactOptional(),
    capture_len: z.int().exactOptional(),
    capture_sample: z
      .string()
      .regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)
      .exactOptional(),
    cond: z.enum(['if', 'unless']).exactOptional(),
    cond_test: z.string().exactOptional(),
    deny_status: z.int().min(200).max(599).nullable().exactOptional(),
    expr: z.string().exactOptional(),
    hdr_expr: z.string().exactOptional(),
    hdr_format: z.string().exactOptional(),
    hdr_match: z.string().exactOptional(),
    hdr_method: z.string().exactOptional(),
    hdr_name: z.string().exactOptional(),
    hdr_prefix: z.string().exactOptional(),
    hint_format: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    hint_name: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    log_level: z
      .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent'])
      .exactOptional(),
    log_profile: z.string().exactOptional(),
    loggers: z
      .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
      .meta({
        description: 'Names of the loggers sections to log to instead of the loggers of the proxy.',
      })
      .exactOptional(),
    lua_action: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    lua_params: z.string().exactOptional(),
    map_file: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    map_keyfmt: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    map_valuefmt: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    mark_value: z
      .string()
      .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
      .exactOptional(),
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    method_fmt: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    nice_value: z.int().min(-1024).max(1024).exactOptional(),
    no_early_hints: z.boolean().exactOptional(),
    normalizer: z
      .enum([
        'fragment-encode',
        'fragment-strip',
        'path-merge-slashes',
        'path-strip-dot',
        'path-strip-dotdot',
        'percent-decode-unreserved',
        'percent-to-uppercase',
        'query-sort-by-name',
      ])
      .exactOptional(),
    normalizer_full: z.boolean().exactOptional(),
    normalizer_strict: z.boolean().exactOptional(),
    path_fmt: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    path_match: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    protocol: z.enum(['ipv4', 'ipv6']).exactOptional(),
    'query-fmt': z.string().exactOptional(),
    redir_code: z
      .union([z.literal(301), z.literal(302), z.literal(303), z.literal(307), z.literal(308)])
      .nullable()
      .exactOptional(),
    redir_option: z.string().exactOptional(),
    redir_type: z.enum(['location', 'prefix', 'scheme']).exactOptional(),
    redir_value: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    resolvers: z.string().exactOptional(),
    return_content: z.string().exactOptional(),
    return_content_format: z
      .enum([
        'default-errorfiles',
        'errorfile',
        'errorfiles',
        'file',
        'lf-file',
        'string',
        'lf-string',
      ])
      .exactOptional(),
    return_content_type: z.string().nullable().exactOptional(),
    return_hdrs: z.array(ReturnHeaderSchema).exactOptional(),
    return_status_code: z.int().min(200).max(599).nullable().exactOptional(),
    rst_ttl: z.int().exactOptional(),
    sc_expr: z.string().exactOptional(),
    sc_id: z.int().exactOptional(),
    sc_idx: z.int().exactOptional(),
    sc_int: z.int().nullable().exactOptional(),
    service_name: z.string().exactOptional(),
    spoe_engine: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    spoe_group: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    strict_mode: z.enum(['on', 'off']).exactOptional(),
    timeout: z.string().exactOptional(),
    timeout_type: z
      .enum(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel'])
      .exactOptional(),
    tos_value: z
      .string()
      .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
      .exactOptional(),
    track_sc_key: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    track_sc_stick_counter: z.int().nullable().exactOptional(),
    track_sc_table: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    type: z.enum([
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
    'uri-fmt': z.string().exactOptional(),
    'uri-match': z.string().exactOptional(),
    var_expr: z.string().exactOptional(),
    var_format: z.string().exactOptional(),
    var_name: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    var_scope: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    wait_at_least: z.int().nullable().exactOptional(),
    wait_time: z.int().min(0).nullable().exactOptional(),
  })
  .meta({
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
  })

export type HttpRequestRule = z.infer<typeof HttpRequestRuleSchema>

export const HttpRequestRulesSchema = z
  .array(HttpRequestRuleSchema)
  .meta({
    description: 'HAProxy HTTP request rules array (corresponds to http-request directives)',
  })

export type HttpRequestRules = z.infer<typeof HttpRequestRulesSchema>

export const HttpResponseRuleSchema = z
  .strictObject({
    acl_file: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    acl_keyfmt: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    bandwidth_limit_limit: z.string().exactOptional(),
    bandwidth_limit_name: z.string().exactOptional(),
    bandwidth_limit_period: z.string().exactOptional(),
    cache_name: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    capture_id: z.int().nullable().exactOptional(),
    capture_sample: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    cond: z.enum(['if', 'unless']).exactOptional(),
    cond_test: z.string().exactOptional(),
    deny_status: z.int().min(200).max(599).nullable().exactOptional(),
    expr: z.string().exactOptional(),
    hdr_expr: z.string().exactOptional(),
    hdr_format: z.string().exactOptional(),
    hdr_match: z.string().exactOptional(),
    hdr_method: z.string().exactOptional(),
    hdr_name: z.string().exactOptional(),
    hdr_prefix: z.string().exactOptional(),
    log_level: z
      .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent'])
      .exactOptional(),
    log_profile: z.string().exactOptional(),
    loggers: z
      .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
      .meta({
        description: 'Names of the loggers sections to log to instead of the loggers of the proxy.',
      })
      .exactOptional(),
    lua_action: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    lua_params: z.string().exactOptional(),
    map_file: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    map_keyfmt: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    map_valuefmt: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    mark_value: z
      .string()
      .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
      .exactOptional(),
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    nice_value: z.int().min(-1024).max(1024).exactOptional(),
    redir_code: z
      .union([z.literal(301), z.literal(302), z.literal(303), z.literal(307), z.literal(308)])
      .nullable()
      .exactOptional(),
    redir_option: z.string().exactOptional(),
    redir_type: z.enum(['location', 'prefix', 'scheme']).exactOptional(),
    redir_value: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    return_content: z.string().exactOptional(),
    return_content_format: z
      .enum([
        'default-errorfiles',
        'errorfile',
        'errorfiles',
        'file',
        'lf-file',
        'string',
        'lf-string',
      ])
      .exactOptional(),
    return_content_type: z.string().nullable().exactOptional(),
    return_hdrs: z.array(ReturnHeaderSchema).exactOptional(),
    return_status_code: z.int().min(200).max(599).nullable().exactOptional(),
    rst_ttl: z.int().exactOptional(),
    sc_expr: z.string().exactOptional(),
    sc_id: z.int().exactOptional(),
    sc_idx: z.int().exactOptional(),
    sc_int: z.int().nullable().exactOptional(),
    spoe_engine: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    spoe_group: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    status: z.int().min(100).max(999).exactOptional(),
    status_reason: z.string().exactOptional(),
    strict_mode: z.enum(['on', 'off']).exactOptional(),
    timeout: z.string().exactOptional(),
    timeout_type: z
      .enum(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel'])
      .exactOptional(),
    tos_value: z
      .string()
      .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
      .exactOptional(),
    track_sc_key: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    track_sc_stick_counter: z.int().nullable().exactOptional(),
    track_sc_table: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    type: z.enum([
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
    var_expr: z.string().exactOptional(),
    var_format: z.string().exactOptional(),
    var_name: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    var_scope: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    wait_at_least: z.int().nullable().exactOptional(),
    wait_time: z.int().min(0).nullable().exactOptional(),
  })
  .meta({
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
  })

export type HttpResponseRule = z.infer<typeof HttpResponseRuleSchema>

export const HttpResponseRulesSchema = z
  .array(HttpResponseRuleSchema)
  .meta({
    description: 'HAProxy HTTP response rules array (corresponds to http-response directives)',
  })

export type HttpResponseRules = z.infer<typeof HttpResponseRulesSchema>

export const LogTargetSchema = z
  .strictObject({
    address: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    facility: z
      .enum([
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
      ])
      .exactOptional(),
    format: z
      .enum(['local', 'rfc3164', 'rfc5424', 'priority', 'short', 'timed', 'iso', 'raw'])
      .exactOptional(),
    global: z.boolean().exactOptional(),
    length: z.int().exactOptional(),
    level: z
      .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug'])
      .exactOptional(),
    loggers: z
      .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
      .meta({
        description:
          'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
      })
      .exactOptional(),
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    minlevel: z
      .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug'])
      .exactOptional(),
    nolog: z.boolean().exactOptional(),
    profile: z.string().exactOptional(),
    sample_range: z.string().exactOptional(),
    sample_size: z.int().exactOptional(),
  })
  .meta({ description: 'Per-instance logging of events and traffic.' })

export type LogTarget = z.infer<typeof LogTargetSchema>

export const LogTargetsSchema = z
  .array(LogTargetSchema)
  .meta({ description: 'HAProxy log target array (corresponds to log directives)' })

export type LogTargets = z.infer<typeof LogTargetsSchema>

export const ServerSwitchingRuleSchema = z
  .strictObject({
    cond: z.enum(['if', 'unless']).exactOptional(),
    cond_test: z.string().exactOptional(),
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    target_server: z.string().regex(/^[^\s]+$/),
  })
  .meta({
    description:
      'HAProxy server switching rule configuration (corresponds to use-server directive)',
    examples: [
      { cond: 'if', cond_test: '{ req.ssl_sni -i www.example.com }', target_server: 'www' },
    ],
  })

export type ServerSwitchingRule = z.infer<typeof ServerSwitchingRuleSchema>

export const ServerSwitchingRulesSchema = z
  .array(ServerSwitchingRuleSchema)
  .meta({
    description:
      'HAProxy backend server switching rules array (corresponds to use-server directives)',
  })

export type ServerSwitchingRules = z.infer<typeof ServerSwitchingRulesSchema>

export const ServerTemplateSchema = z
  .intersection(
    ServerParamsSchema,
    z.object({
      fqdn: z.string(),
      id: z.int().nullable().exactOptional(),
      metadata: z.record(z.string(), z.object({})).exactOptional(),
      num_or_range: z.string(),
      port: z.int().min(1).max(65535).nullable().exactOptional(),
      prefix: z.string().regex(/^[^\s]+$/),
    }),
  )
  .meta({
    description: 'Set a template to initialize servers with shared parameters.',
    examples: [{ fqdn: 'google.com', num_or_range: '1-3', port: 80, prefix: 'srv' }],
  })

export type ServerTemplate = z.infer<typeof ServerTemplateSchema>

export const ServerSchema = z
  .intersection(
    ServerParamsSchema,
    z.object({
      address: z.string().regex(/^[^\s]+$/),
      id: z.int().nullable().exactOptional(),
      metadata: z.record(z.string(), z.object({})).exactOptional(),
      name: z.string().regex(/^[^\s]+$/),
      port: z.int().min(1).max(65535).nullable().exactOptional(),
    }),
  )
  .meta({
    description: 'HAProxy backend server configuration',
    examples: [{ address: '10.1.1.1', name: 'www', port: 8080 }],
  })

export type Server = z.infer<typeof ServerSchema>

export const StickRuleSchema = z
  .strictObject({
    cond: z.enum(['if', 'unless']).exactOptional(),
    cond_test: z.string().exactOptional(),
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    pattern: z.string().regex(/^[^\s]+$/),
    table: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    type: z.enum(['match', 'on', 'store-request', 'store-response']),
  })
  .meta({
    description:
      'Define a pattern used to create an entry in a stickiness table or matching condition or associate a user to a server.',
    examples: [{ pattern: 'src', type: 'match' }],
  })

export type StickRule = z.infer<typeof StickRuleSchema>

export const StickRulesSchema = z
  .array(StickRuleSchema)
  .meta({
    description:
      'HAProxy backend stick rules array (corresponds to stick store-request, stick match, stick on, stick store-response)',
  })

export type StickRules = z.infer<typeof StickRulesSchema>

export const TcpCheckSchema = z.object({
  action: z.enum([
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
  addr: z
    .string()
    .regex(/^[^\s]+$/)
    .exactOptional(),
  alpn: z
    .string()
    .regex(/^[^\s]+$/)
    .exactOptional(),
  check_comment: z.string().exactOptional(),
  data: z.string().exactOptional(),
  default: z.boolean().exactOptional(),
  error_status: z.enum(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON']).exactOptional(),
  exclamation_mark: z.boolean().exactOptional(),
  fmt: z.string().exactOptional(),
  hex_fmt: z.string().exactOptional(),
  hex_string: z.string().exactOptional(),
  linger: z.boolean().exactOptional(),
  match: z
    .enum(['string', 'rstring', 'string-lf', 'binary', 'rbinary', 'binary-lf'])
    .exactOptional(),
  metadata: z.record(z.string(), z.object({})).exactOptional(),
  min_recv: z.int().exactOptional(),
  ok_status: z.enum(['L7OK', 'L7OKC', 'L6OK', 'L4OK']).exactOptional(),
  on_error: z.string().exactOptional(),
  on_success: z.string().exactOptional(),
  pattern: z.string().exactOptional(),
  port: z.int().min(1).max(65535).nullable().exactOptional(),
  port_string: z.string().exactOptional(),
  proto: z.string().exactOptional(),
  send_proxy: z.boolean().exactOptional(),
  sni: z.string().exactOptional(),
  ssl: z.boolean().exactOptional(),
  'status-code': z.string().exactOptional(),
  tout_status: z.enum(['L7TOUT', 'L6TOUT', 'L4TOUT']).exactOptional(),
  var_expr: z.string().exactOptional(),
  var_fmt: z.string().exactOptional(),
  var_name: z
    .string()
    .regex(/^[^\s]+$/)
    .exactOptional(),
  var_scope: z
    .string()
    .regex(/^[^\s]+$/)
    .exactOptional(),
  via_socks4: z.boolean().exactOptional(),
})

export type TcpCheck = z.infer<typeof TcpCheckSchema>

export const TcpChecksSchema = z.array(TcpCheckSchema)

export type TcpChecks = z.infer<typeof TcpChecksSchema>

export const TcpRequestRuleSchema = z
  .strictObject({
    action: z
      .enum([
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
      ])
      .exactOptional(),
    bandwidth_limit_limit: z.string().exactOptional(),
    bandwidth_limit_name: z.string().exactOptional(),
    bandwidth_limit_period: z.string().exactOptional(),
    capture_len: z.int().exactOptional(),
    capture_sample: z
      .string()
      .regex(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)
      .exactOptional(),
    cond: z.enum(['if', 'unless']).exactOptional(),
    cond_test: z.string().exactOptional(),
    expr: z.string().exactOptional(),
    gpt_value: z.string().exactOptional(),
    log_level: z
      .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent'])
      .exactOptional(),
    log_profile: z.string().exactOptional(),
    loggers: z
      .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
      .meta({
        description: 'Names of the loggers sections to log to instead of the loggers of the proxy.',
      })
      .exactOptional(),
    lua_action: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    lua_params: z.string().exactOptional(),
    mark_value: z
      .string()
      .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
      .exactOptional(),
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    nice_value: z.int().min(-1024).max(1024).exactOptional(),
    resolve_protocol: z.enum(['ipv4', 'ipv6']).exactOptional(),
    resolve_resolvers: z.string().exactOptional(),
    resolve_var: z.string().exactOptional(),
    rst_ttl: z.int().exactOptional(),
    sc_idx: z.string().exactOptional(),
    sc_inc_id: z.string().exactOptional(),
    sc_int: z.int().nullable().exactOptional(),
    server_name: z.string().exactOptional(),
    service_name: z.string().exactOptional(),
    spoe_engine_name: z.string().exactOptional(),
    spoe_group_name: z.string().exactOptional(),
    switch_mode_proto: z.string().exactOptional(),
    timeout: z.int().nullable().exactOptional(),
    tos_value: z
      .string()
      .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
      .exactOptional(),
    track_key: z.string().exactOptional(),
    track_stick_counter: z.int().nullable().exactOptional(),
    track_table: z.string().exactOptional(),
    type: z.enum(['connection', 'content', 'inspect-delay', 'session']),
    var_format: z.string().exactOptional(),
    var_name: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    var_scope: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
  })
  .meta({
    description: 'HAProxy TCP Request Rule configuration (corresponds to tcp-request)',
    examples: [{ cond: 'if', cond_test: '{ src 192.168.0.0/16 }', index: 0, type: 'connection' }],
  })

export type TcpRequestRule = z.infer<typeof TcpRequestRuleSchema>

export const TcpRequestRulesSchema = z
  .array(TcpRequestRuleSchema)
  .meta({ description: 'HAProxy TCP request rules array (corresponds to tcp-request directive)' })

export type TcpRequestRules = z.infer<typeof TcpRequestRulesSchema>

export const TcpResponseRuleSchema = z
  .strictObject({
    action: z
      .enum([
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
      ])
      .exactOptional(),
    bandwidth_limit_limit: z.string().exactOptional(),
    bandwidth_limit_name: z.string().exactOptional(),
    bandwidth_limit_period: z.string().exactOptional(),
    cond: z.enum(['if', 'unless']).exactOptional(),
    cond_test: z.string().exactOptional(),
    expr: z.string().exactOptional(),
    log_level: z
      .enum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent'])
      .exactOptional(),
    log_profile: z.string().exactOptional(),
    loggers: z
      .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
      .meta({
        description: 'Names of the loggers sections to log to instead of the loggers of the proxy.',
      })
      .exactOptional(),
    lua_action: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    lua_params: z.string().exactOptional(),
    mark_value: z
      .string()
      .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
      .exactOptional(),
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    nice_value: z.int().min(-1024).max(1024).exactOptional(),
    rst_ttl: z.int().exactOptional(),
    sc_expr: z.string().exactOptional(),
    sc_id: z.int().exactOptional(),
    sc_idx: z.int().exactOptional(),
    sc_int: z.int().nullable().exactOptional(),
    spoe_engine: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    spoe_group: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    timeout: z.int().nullable().exactOptional(),
    tos_value: z
      .string()
      .regex(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)
      .exactOptional(),
    type: z.enum(['content', 'inspect-delay']),
    var_format: z.string().exactOptional(),
    var_name: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    var_scope: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
  })
  .meta({
    description: 'HAProxy TCP Response Rule configuration (corresponds to tcp-response)',
    examples: [{ cond: 'if', cond_test: '{ src 192.168.0.0/16 }', index: 0, type: 'content' }],
  })

export type TcpResponseRule = z.infer<typeof TcpResponseRuleSchema>

export const TcpResponseRulesSchema = z
  .array(TcpResponseRuleSchema)
  .meta({ description: 'HAProxy TCP response rules array (corresponds to tcp-response directive)' })

export type TcpResponseRules = z.infer<typeof TcpResponseRulesSchema>

export const BackendSchema = z
  .intersection(
    BackendBaseSchema,
    z.object({
      acl_list: AclsSchema.exactOptional(),
      filter_config_list: FilterConfigsSchema.exactOptional(),
      filter_list: FiltersSchema.exactOptional(),
      filter_rule_list: FilterRulesSchema.exactOptional(),
      filter_sequence_list: FilterSequencesSchema.exactOptional(),
      http_after_response_rule_list: HttpAfterResponseRulesSchema.exactOptional(),
      http_check_list: HttpChecksSchema.exactOptional(),
      http_error_rule_list: HttpErrorRulesSchema.exactOptional(),
      http_request_rule_list: HttpRequestRulesSchema.exactOptional(),
      http_response_rule_list: HttpResponseRulesSchema.exactOptional(),
      log_target_list: LogTargetsSchema.exactOptional(),
      server_switching_rule_list: ServerSwitchingRulesSchema.exactOptional(),
      server_templates: z.record(z.string(), ServerTemplateSchema).exactOptional(),
      servers: z.record(z.string(), ServerSchema).exactOptional(),
      stick_rule_list: StickRulesSchema.exactOptional(),
      tcp_check_rule_list: TcpChecksSchema.exactOptional(),
      tcp_request_rule_list: TcpRequestRulesSchema.exactOptional(),
      tcp_response_rule_list: TcpResponseRulesSchema.exactOptional(),
    }),
  )
  .meta({ description: 'Backend with all its children resources' })

export type Backend = z.infer<typeof BackendSchema>

export const BackendSwitchingRuleSchema = z
  .strictObject({
    cond: z.enum(['if', 'unless']).exactOptional(),
    cond_test: z.string().exactOptional(),
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    name: z.string().regex(/^[^\s]+$/),
  })
  .meta({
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
  })

export type BackendSwitchingRule = z.infer<typeof BackendSwitchingRuleSchema>

export const BackendSwitchingRulesSchema = z
  .array(BackendSwitchingRuleSchema)
  .meta({
    description: 'HAProxy backend switching rules array (corresponds to use_backend directives)',
  })

export type BackendSwitchingRules = z.infer<typeof BackendSwitchingRulesSchema>

export const BackendsSchema = z.array(BackendSchema).meta({ description: 'HAProxy backends array' })

export type Backends = z.infer<typeof BackendsSchema>

export const BindParamsSchema = z.strictObject({
  accept_netscaler_cip: z.int().exactOptional(),
  accept_proxy: z.boolean().exactOptional(),
  allow_0rtt: z.boolean().exactOptional(),
  alpn: z
    .string()
    .regex(/^[^\s]+$/)
    .exactOptional(),
  backlog: z.string().exactOptional(),
  ca_ignore_err: z.string().exactOptional(),
  ca_sign_file: z.string().exactOptional(),
  ca_sign_pass: z.string().exactOptional(),
  ca_verify_file: z.string().exactOptional(),
  cc: z.string().exactOptional(),
  ciphers: z.string().exactOptional(),
  ciphersuites: z.string().exactOptional(),
  client_sigalgs: z.string().exactOptional(),
  crl_file: z.string().exactOptional(),
  crt_ignore_err: z.string().exactOptional(),
  crt_list: z
    .string()
    .meta({
      description:
        "All of the certificate list files delimited by ':' as mentioned as a crt-list on the bind line.",
    })
    .exactOptional(),
  curves: z.string().exactOptional(),
  default_crt_list: z.array(z.string().regex(/^[^\s]+$/)).exactOptional(),
  defer_accept: z.boolean().exactOptional(),
  ecdhe: z.string().exactOptional(),
  expose_fd_listeners: z.boolean().exactOptional(),
  force_sslv3: z
    .boolean()
    .meta({
      description:
        'This field is deprecated in favor of sslv3, and will be removed in a future release',
    })
    .exactOptional(),
  force_strict_sni: z.enum(['enabled', 'disabled']).exactOptional(),
  force_tlsv10: z
    .boolean()
    .meta({
      description:
        'This field is deprecated in favor of tlsv10, and will be removed in a future release',
    })
    .exactOptional(),
  force_tlsv11: z
    .boolean()
    .meta({
      description:
        'This field is deprecated in favor of tlsv11, and will be removed in a future release',
    })
    .exactOptional(),
  force_tlsv12: z
    .boolean()
    .meta({
      description:
        'This field is deprecated in favor of tlsv12, and will be removed in a future release',
    })
    .exactOptional(),
  force_tlsv13: z
    .boolean()
    .meta({
      description:
        'This field is deprecated in favor of tlsv13, and will be removed in a future release',
    })
    .exactOptional(),
  generate_certificates: z.boolean().exactOptional(),
  gid: z.int().exactOptional(),
  group: z.string().exactOptional(),
  guid_prefix: z
    .string()
    .regex(/^[A-Za-z0-9-_.:]+$/)
    .exactOptional(),
  http_hardening: z
    .string()
    .regex(/^[^\s]+$/)
    .meta({
      description:
        'Name of the http-hardening profile applied to connections accepted on this bind,\nor "auto" to use no explicit profile.\n',
    })
    .exactOptional(),
  id: z.string().exactOptional(),
  idle_ping: z.int().min(0).nullable().exactOptional(),
  interface: z.string().exactOptional(),
  ktls: z.enum(['on', 'off']).exactOptional(),
  label: z.string().exactOptional(),
  level: z
    .enum(['user', 'operator', 'admin'])
    .meta({ examples: ['user'] })
    .exactOptional(),
  maxconn: z
    .int()
    .meta({ examples: [1234] })
    .exactOptional(),
  mode: z.string().exactOptional(),
  mss: z.string().exactOptional(),
  namespace: z
    .string()
    .meta({ examples: ['app'] })
    .exactOptional(),
  nbconn: z.int().exactOptional(),
  nice: z
    .int()
    .meta({ examples: [1] })
    .exactOptional(),
  no_alpn: z.boolean().exactOptional(),
  no_ca_names: z.boolean().exactOptional(),
  no_sslv3: z
    .boolean()
    .meta({
      description:
        'This field is deprecated in favor of sslv3, and will be removed in a future release',
    })
    .exactOptional(),
  no_strict_sni: z.boolean().exactOptional(),
  no_tls_tickets: z
    .boolean()
    .meta({
      description:
        'This field is deprecated in favor of tls_tickets, and will be removed in a future release',
    })
    .exactOptional(),
  no_tlsv10: z
    .boolean()
    .meta({
      description:
        'This field is deprecated in favor of tlsv10, and will be removed in a future release',
    })
    .exactOptional(),
  no_tlsv11: z
    .boolean()
    .meta({
      description:
        'This field is deprecated in favor of tlsv11, and will be removed in a future release',
    })
    .exactOptional(),
  no_tlsv12: z
    .boolean()
    .meta({
      description:
        'This field is deprecated in favor of tlsv12, and will be removed in a future release',
    })
    .exactOptional(),
  no_tlsv13: z
    .boolean()
    .meta({
      description:
        'This field is deprecated in favor of tlsv13, and will be removed in a future release',
    })
    .exactOptional(),
  npn: z.string().exactOptional(),
  prefer_client_ciphers: z.boolean().exactOptional(),
  proto: z.string().exactOptional(),
  'quic-cc-algo': z.enum(['cubic', 'newreno', 'bbr', 'nocc']).exactOptional(),
  'quic-force-retry': z.boolean().exactOptional(),
  'quic-socket': z.enum(['connection', 'listener']).exactOptional(),
  quic_cc_algo_burst_size: z.int().min(0).max(1024).nullable().exactOptional(),
  quic_cc_algo_max_window: z.int().min(10).max(4194304).nullable().exactOptional(),
  severity_output: z
    .enum(['none', 'number', 'string'])
    .meta({ examples: ['none'] })
    .exactOptional(),
  shards: z
    .string()
    .regex(/^(by-thread|by-group|[0-9]+)$/)
    .exactOptional(),
  sigalgs: z.string().exactOptional(),
  ssl: z.boolean().exactOptional(),
  ssl_cafile: z
    .string()
    .regex(/^[^\s]+$/)
    .exactOptional(),
  ssl_certificate: z
    .string()
    .regex(/^[^\s]+$/)
    .meta({
      description:
        "All of the certificates delimited by ':' as mentioned as a crt on the bind line.",
    })
    .exactOptional(),
  ssl_max_ver: z.enum(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3']).exactOptional(),
  ssl_min_ver: z.enum(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3']).exactOptional(),
  sslv3: z.enum(['enabled', 'disabled']).exactOptional(),
  strict_sni: z.boolean().exactOptional(),
  tcp_md5sig: z
    .string()
    .regex(/^[^\s]+$/)
    .exactOptional(),
  tcp_ss: z
    .union([z.literal(1), z.literal(2), z.literal(3)])
    .meta({
      description:
        'Sets the TCP Save SYN option for all incoming connections instantiated from this listening socket',
    })
    .exactOptional(),
  tcp_user_timeout: z.int().nullable().exactOptional(),
  tfo: z.boolean().exactOptional(),
  thread: z.string().exactOptional(),
  tls_ticket_keys: z.string().exactOptional(),
  tls_tickets: z.enum(['enabled', 'disabled']).exactOptional(),
  tlsv10: z.enum(['enabled', 'disabled']).exactOptional(),
  tlsv11: z.enum(['enabled', 'disabled']).exactOptional(),
  tlsv12: z.enum(['enabled', 'disabled']).exactOptional(),
  tlsv13: z.enum(['enabled', 'disabled']).exactOptional(),
  transparent: z.boolean().exactOptional(),
  uid: z.string().exactOptional(),
  user: z.string().exactOptional(),
  v4v6: z.boolean().exactOptional(),
  v6only: z.boolean().exactOptional(),
  verify: z
    .enum(['none', 'optional', 'required'])
    .meta({ examples: ['none'] })
    .exactOptional(),
})

export type BindParams = z.infer<typeof BindParamsSchema>

export const BindSchema = z
  .intersection(
    BindParamsSchema,
    z.strictObject({
      address: z
        .string()
        .regex(/^[^\s]+$/)
        .meta({ examples: ['127.0.0.1'] })
        .exactOptional(),
      metadata: z.record(z.string(), z.object({})).exactOptional(),
      name: z.string().regex(/^[^\s]+$/),
      port: z
        .int()
        .min(1)
        .max(65535)
        .nullable()
        .meta({ examples: [80] })
        .exactOptional(),
      'port-range-end': z
        .int()
        .min(1)
        .max(65535)
        .nullable()
        .meta({ examples: [81] })
        .exactOptional(),
    }),
  )
  .meta({ description: 'HAProxy frontend bind configuration' })

export type Bind = z.infer<typeof BindSchema>

export const BindsSchema = z
  .array(BindSchema)
  .meta({ description: 'HAProxy frontend binds array (corresponds to bind directives)' })

export type Binds = z.infer<typeof BindsSchema>

export const CacheSchema = z
  .object({
    early_hints: z
      .object({
        mode: z.enum(['on', 'off', 'only']),
        ratio: z.int().min(1).max(99).nullable().exactOptional(),
      })
      .nullable()
      .exactOptional(),
    max_age: z.int().exactOptional(),
    max_object_size: z.int().exactOptional(),
    max_secondary_entries: z.int().exactOptional(),
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    name: z.string().regex(/^[A-Za-z0-9-_.:]+$/),
    process_vary: z.boolean().nullable().exactOptional(),
    total_max_size: z.int().min(1).max(4095).exactOptional(),
  })
  .meta({ description: 'HAPRoxy Cache section' })

export type Cache = z.infer<typeof CacheSchema>

export const CachesSchema = z.array(CacheSchema).meta({ description: 'HAProxy caches array' })

export type Caches = z.infer<typeof CachesSchema>

export const CaptureSchema = z.object({
  length: z.int(),
  metadata: z.record(z.string(), z.object({})).exactOptional(),
  type: z.enum(['request', 'response']),
})

export type Capture = z.infer<typeof CaptureSchema>

export const CapturesSchema = z.array(CaptureSchema)

export type Captures = z.infer<typeof CapturesSchema>

export const ConsulSchema = z
  .strictObject({
    address: z.string().regex(/^[^\s]+$/),
    defaults: z
      .string()
      .meta({
        description: 'Name of the defaults section to be used in backends created by this service',
      })
      .exactOptional(),
    description: z.string().exactOptional(),
    enabled: z.boolean(),
    health_check_policy: z
      .enum(['none', 'any', 'all', 'min'])
      .default('none')
      .meta({
        description:
          "Defines the health check conditions required for each node to be considered valid for the service.\n  none: all nodes are considered valid\n  any: a node is considered valid if any one health check is 'passing'\n  all: a node is considered valid if all health checks are 'passing'\n  min: a node is considered valid if the number of 'passing' checks is greater or equal to the 'health_check_policy_min' value.\n    If the node has less health checks configured then 'health_check_policy_min' it is considered invalid.",
      })
      .exactOptional(),
    health_check_policy_min: z.int().exactOptional(),
    id: z
      .string()
      .regex(/^[^\s]+$/)
      .nullable()
      .meta({ description: 'Auto generated ID.' })
      .exactOptional(),
    mode: z.enum(['http', 'https']).default('http').exactOptional(),
    name: z.string().exactOptional(),
    namespace: z.string().exactOptional(),
    port: z.int().min(1).max(65535),
    retry_timeout: z
      .int()
      .min(1)
      .meta({
        description: 'Duration in seconds in-between data pulling requests to the consul server',
      }),
    server_slots_base: z.int().default(10).exactOptional(),
    server_slots_growth_increment: z.int().exactOptional(),
    server_slots_growth_type: z
      .enum(['linear', 'exponential'])
      .default('exponential')
      .exactOptional(),
    service_allowlist: z.array(z.string().regex(/^[^\s]+$/)).exactOptional(),
    service_denylist: z.array(z.string().regex(/^[^\s]+$/)).exactOptional(),
    service_name_regexp: z
      .string()
      .meta({ description: 'Regular expression used to filter services by name.' })
      .exactOptional(),
    token: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
  })
  .meta({
    description: 'Consul server configuration',
    examples: [{ address: '127.0.0.1', enabled: true, id: '0', port: 90, retry_timeout: 10 }],
  })

export type Consul = z.infer<typeof ConsulSchema>

export const ConsulsSchema = z.array(ConsulSchema).meta({ description: 'Consuls array' })

export type Consuls = z.infer<typeof ConsulsSchema>

export const CrtLoadSchema = z
  .object({
    acme: z.string().meta({ description: 'ACME section name to use' }).exactOptional(),
    alias: z.string().meta({ description: 'Certificate alias' }).exactOptional(),
    bits: z
      .int()
      .nullable()
      .meta({
        description: 'Number of bits used with generate-dummy and the RSA key type (default 2048)',
      })
      .exactOptional(),
    certificate: z.string().meta({ description: 'Certificate filename' }),
    curves: z
      .string()
      .meta({
        description: 'Curves used with generate-dummy and the ECDSA key type (default P-384)',
      })
      .exactOptional(),
    domains: z
      .array(z.string())
      .meta({ description: 'List of domains used to generate the certificate with ACME' })
      .exactOptional(),
    generate_dummy: z
      .enum(['enabled', 'disabled'])
      .meta({
        description:
          'Generate a private key and self-signed certificate at configuration parsing time (default disabled)',
      })
      .exactOptional(),
    ips: z
      .array(z.string())
      .meta({ description: 'List of IP addresses included as IP SANs in the ACME certificate' })
      .exactOptional(),
    issuer: z.string().meta({ description: 'OCSP issuer filename' }).exactOptional(),
    jwt: z
      .enum(['enabled', 'disabled'])
      .meta({
        description:
          'Allow this certificate to be used for JWT validation or decryption (default disabled)',
      })
      .exactOptional(),
    key: z.string().meta({ description: 'Private key filename' }).exactOptional(),
    keytype: z
      .enum(['RSA', 'ECDSA'])
      .meta({ description: 'Private key type used with generate-dummy (default RSA)' })
      .exactOptional(),
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    ocsp: z.string().meta({ description: 'OCSP response filename' }).exactOptional(),
    ocsp_update: z
      .enum(['enabled', 'disabled'])
      .meta({ description: 'Automatic OCSP response update' })
      .exactOptional(),
    sctl: z
      .string()
      .meta({ description: 'Signed Certificate Timestamp List filename' })
      .exactOptional(),
  })
  .meta({ description: 'Loads a certificate from a store with options' })

export type CrtLoad = z.infer<typeof CrtLoadSchema>

export const CrtLoadsSchema = z
  .array(CrtLoadSchema)
  .meta({ description: 'List of certificates to load from a Certificate Store' })

export type CrtLoads = z.infer<typeof CrtLoadsSchema>

export const CrtStoreBaseSchema = z
  .strictObject({
    crt_base: z
      .string()
      .meta({ description: 'Default directory to fetch SSL certificates from' })
      .exactOptional(),
    key_base: z
      .string()
      .meta({ description: 'Default directory to fetch SSL private keys from' })
      .exactOptional(),
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    name: z.string().regex(/^[A-Za-z0-9-_]+$/),
  })
  .meta({
    description: 'Storage mechanism to load and store certificates used in the configuration',
  })

export type CrtStoreBase = z.infer<typeof CrtStoreBaseSchema>

export const CrtStoreSchema = z
  .intersection(
    CrtStoreBaseSchema,
    z.object({ crt_loads: z.record(z.string(), CrtLoadSchema).exactOptional() }),
  )
  .meta({
    description: 'Storage mechanism to load and store certificates used in the configuration',
  })

export type CrtStore = z.infer<typeof CrtStoreSchema>

export const CrtStoresSchema = z
  .array(CrtStoreSchema)
  .meta({ description: 'List of Certificate Stores' })

export type CrtStores = z.infer<typeof CrtStoresSchema>

export const DebugOptionsSchema = z.object({
  anonkey: z.int().min(0).max(4294967295).nullable().exactOptional(),
  counters: z.enum(['enabled', 'disabled']).exactOptional(),
  quick_exit: z.boolean().exactOptional(),
  quiet: z.boolean().exactOptional(),
  stress_level: z.int().min(0).max(9).nullable().exactOptional(),
  zero_warning: z.boolean().exactOptional(),
})

export type DebugOptions = z.infer<typeof DebugOptionsSchema>

export const DefaultBindSchema = z
  .intersection(
    BindParamsSchema,
    z.object({
      metadata: z.record(z.string(), z.object({})).exactOptional(),
      name: z
        .string()
        .regex(/^[^\s]+$/)
        .exactOptional(),
    }),
  )
  .meta({ description: 'HAProxy default bind configuration' })

export type DefaultBind = z.infer<typeof DefaultBindSchema>

export const MonitorUriSchema = z.string()

export type MonitorUri = z.infer<typeof MonitorUriSchema>

export const DefaultsBaseSchema = z
  .strictObject({
    abortonclose: z.enum(['enabled', 'disabled']).exactOptional(),
    accept_invalid_http_request: z.enum(['enabled', 'disabled']).exactOptional(),
    accept_invalid_http_response: z.enum(['enabled', 'disabled']).exactOptional(),
    accept_unsafe_violations_in_http_request: z.enum(['enabled', 'disabled']).exactOptional(),
    accept_unsafe_violations_in_http_response: z.enum(['enabled', 'disabled']).exactOptional(),
    adv_check: z
      .enum([
        'httpchk',
        'ldap-check',
        'mysql-check',
        'pgsql-check',
        'redis-check',
        'smtpchk',
        'ssl-hello-chk',
        'tcp-check',
      ])
      .exactOptional(),
    allbackups: z.enum(['enabled', 'disabled']).exactOptional(),
    backlog: z.int().nullable().exactOptional(),
    balance: BalanceSchema.exactOptional(),
    check_timeout: z.int().nullable().exactOptional(),
    checkcache: z.enum(['enabled', 'disabled']).exactOptional(),
    clflog: z.boolean().exactOptional(),
    client_fin_timeout: z.int().min(0).nullable().exactOptional(),
    client_hs_timeout: z.int().min(0).nullable().exactOptional(),
    client_timeout: z.int().min(0).nullable().exactOptional(),
    clitcpka: z.enum(['enabled', 'disabled']).exactOptional(),
    clitcpka_cnt: z.int().nullable().exactOptional(),
    clitcpka_idle: z.int().nullable().exactOptional(),
    clitcpka_intvl: z.int().nullable().exactOptional(),
    compression: CompressionSchema.exactOptional(),
    connect_timeout: z.int().min(0).nullable().exactOptional(),
    contstats: z.literal('enabled').exactOptional(),
    cookie: CookieSchema.exactOptional(),
    default_backend: z
      .string()
      .regex(/^[A-Za-z0-9-_.:]+$/)
      .exactOptional(),
    default_server: DefaultServerSchema.exactOptional(),
    disable_h2_upgrade: z.enum(['enabled', 'disabled']).exactOptional(),
    disabled: z.boolean().exactOptional(),
    dontlog_normal: z.enum(['enabled', 'disabled']).exactOptional(),
    dontlognull: z.enum(['enabled', 'disabled']).exactOptional(),
    dynamic_cookie_key: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    email_alert: EmailAlertSchema.exactOptional(),
    enabled: z.boolean().exactOptional(),
    error_files: z.array(ErrorfileSchema).exactOptional(),
    error_log_format: z.string().exactOptional(),
    errorfiles_from_http_errors: z.array(ErrorfilesSchema).exactOptional(),
    errorloc302: ErrorlocSchema.exactOptional(),
    errorloc303: ErrorlocSchema.exactOptional(),
    external_check: z.enum(['enabled', 'disabled']).exactOptional(),
    external_check_command: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    external_check_path: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    forwarded: ForwardedSchema.exactOptional(),
    forwardfor: ForwardforSchema.exactOptional(),
    from: z
      .string()
      .regex(/^[A-Za-z0-9-_.:]+$/)
      .exactOptional(),
    fullconn: z.int().nullable().exactOptional(),
    h1_case_adjust_bogus_client: z.enum(['enabled', 'disabled']).exactOptional(),
    h1_case_adjust_bogus_server: z.enum(['enabled', 'disabled']).exactOptional(),
    hash_balance_factor: z.int().nullable().exactOptional(),
    hash_preserve_affinity: z.enum(['always', 'maxconn', 'maxqueue']).exactOptional(),
    hash_type: HashTypeSchema.exactOptional(),
    'http-buffer-request': z.enum(['enabled', 'disabled']).exactOptional(),
    'http-drop-request-trailers': z.enum(['enabled', 'disabled']).exactOptional(),
    'http-drop-response-trailers': z.enum(['enabled', 'disabled']).exactOptional(),
    http_connection_mode: z
      .enum(['httpclose', 'http-server-close', 'http-keep-alive'])
      .exactOptional(),
    http_ignore_probes: z.enum(['enabled', 'disabled']).exactOptional(),
    http_keep_alive_timeout: z.int().min(0).nullable().exactOptional(),
    http_no_delay: z.enum(['enabled', 'disabled']).exactOptional(),
    http_pretend_keepalive: z.enum(['enabled', 'disabled']).exactOptional(),
    http_request_timeout: z.int().min(0).nullable().exactOptional(),
    http_restrict_req_hdr_names: z.enum(['preserve', 'delete', 'reject']).exactOptional(),
    http_reuse: z.enum(['aggressive', 'always', 'never', 'safe']).exactOptional(),
    http_send_name_header: z
      .string()
      .nullable()
      .meta({ description: 'Add the server name to a request' })
      .exactOptional(),
    http_use_proxy_header: z.enum(['enabled', 'disabled']).exactOptional(),
    httpchk_params: HttpchkParamsSchema.exactOptional(),
    httplog: z.boolean().exactOptional(),
    httpslog: z.enum(['enabled', 'disabled']).exactOptional(),
    idle_close_on_response: z.enum(['enabled', 'disabled']).exactOptional(),
    independent_streams: z.enum(['enabled', 'disabled']).exactOptional(),
    load_server_state_from_file: z.enum(['global', 'local', 'none']).exactOptional(),
    log_format: z.string().exactOptional(),
    log_format_sd: z.string().exactOptional(),
    log_health_checks: z.enum(['enabled', 'disabled']).exactOptional(),
    log_separate_errors: z.enum(['enabled', 'disabled']).exactOptional(),
    log_steps: z
      .array(z.enum(['accept', 'request', 'connect', 'response', 'close', 'error', 'any']))
      .exactOptional(),
    log_tag: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    logasap: z.enum(['enabled', 'disabled']).exactOptional(),
    max_keep_alive_queue: z
      .int()
      .nullable()
      .meta({ description: 'Maximum server queue size for maintaining keep-alive connections' })
      .exactOptional(),
    max_session_srv_conns: z.int().min(0).nullable().exactOptional(),
    maxconn: z.int().nullable().exactOptional(),
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    mode: z.enum(['tcp', 'http', 'log']).exactOptional(),
    monitor_uri: MonitorUriSchema.exactOptional(),
    mysql_check_params: MysqlCheckParamsSchema.exactOptional(),
    name: z.string().regex(/^[A-Za-z0-9-_.:]+$/),
    nolinger: z.enum(['enabled', 'disabled']).exactOptional(),
    originalto: OriginaltoSchema.exactOptional(),
    persist: z.enum(['enabled', 'disabled']).exactOptional(),
    persist_rule: PersistRuleSchema.exactOptional(),
    pgsql_check_params: PgsqlCheckParamsSchema.exactOptional(),
    prefer_last_server: z.enum(['enabled', 'disabled']).exactOptional(),
    queue_timeout: z.int().min(0).nullable().exactOptional(),
    rate_limit_sessions: z.int().min(0).max(4294967295).nullable().exactOptional(),
    redispatch: RedispatchSchema.exactOptional(),
    retries: z.int().nullable().exactOptional(),
    retry_on: z
      .string()
      .meta({ description: 'Specify when to attempt to automatically retry a failed request' })
      .exactOptional(),
    server_fin_timeout: z.int().min(0).nullable().exactOptional(),
    server_timeout: z.int().min(0).nullable().exactOptional(),
    smtpchk_params: SmtpchkParamsSchema.exactOptional(),
    socket_stats: z.enum(['enabled', 'disabled']).exactOptional(),
    source: SourceSchema.exactOptional(),
    splice_auto: z.enum(['enabled', 'disabled']).exactOptional(),
    splice_request: z.enum(['enabled', 'disabled']).exactOptional(),
    splice_response: z.enum(['enabled', 'disabled']).exactOptional(),
    spop_check: z.enum(['enabled', 'disabled']).exactOptional(),
    srvtcpka: z.enum(['enabled', 'disabled']).exactOptional(),
    srvtcpka_cnt: z.int().nullable().exactOptional(),
    srvtcpka_idle: z.int().nullable().exactOptional(),
    srvtcpka_intvl: z.int().nullable().exactOptional(),
    stats_options: StatsOptionsSchema.exactOptional(),
    tarpit_timeout: z.int().min(0).nullable().exactOptional(),
    tcp_clflog: z.boolean().exactOptional(),
    tcp_smart_accept: z.enum(['enabled', 'disabled']).exactOptional(),
    tcp_smart_connect: z.enum(['enabled', 'disabled']).exactOptional(),
    tcpka: z.enum(['enabled', 'disabled']).exactOptional(),
    tcplog: z.boolean().exactOptional(),
    transparent: z.enum(['enabled', 'disabled']).exactOptional(),
    tunnel_timeout: z.int().min(0).nullable().exactOptional(),
    unique_id_format: z.string().exactOptional(),
    unique_id_header: z.string().exactOptional(),
    use_small_buffers: UseSmallBuffersSchema.exactOptional(),
  })
  .meta({ description: 'HAProxy defaults configuration' })

export type DefaultsBase = z.infer<typeof DefaultsBaseSchema>

export const QuicInitialRuleSchema = z
  .strictObject({
    cond: z.enum(['if', 'unless']).exactOptional(),
    cond_test: z.string().exactOptional(),
    log_profile: z.string().exactOptional(),
    loggers: z
      .array(z.string().regex(/^[A-Za-z0-9-_.:]+$/))
      .meta({
        description: 'Names of the loggers sections to log to instead of the loggers of the proxy.',
      })
      .exactOptional(),
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    type: z.enum(['reject', 'accept', 'send-retry', 'dgram-drop', 'do-log']),
  })
  .meta({ description: 'QUIC Initial configuration', examples: [{ type: 'reject' }] })

export type QuicInitialRule = z.infer<typeof QuicInitialRuleSchema>

export const QuicInitialRulesSchema = z.array(QuicInitialRuleSchema)

export type QuicInitialRules = z.infer<typeof QuicInitialRulesSchema>

export const DefaultsSchema = z
  .intersection(
    DefaultsBaseSchema,
    z.object({
      acl_list: AclsSchema.exactOptional(),
      filter_config_list: FilterConfigsSchema.exactOptional(),
      filter_rule_list: FilterRulesSchema.exactOptional(),
      filter_sequence_list: FilterSequencesSchema.exactOptional(),
      http_after_response_rule_list: HttpAfterResponseRulesSchema.exactOptional(),
      http_check_list: HttpChecksSchema.exactOptional(),
      http_error_rule_list: HttpErrorRulesSchema.exactOptional(),
      http_request_rule_list: HttpRequestRulesSchema.exactOptional(),
      http_response_rule_list: HttpResponseRulesSchema.exactOptional(),
      log_target_list: LogTargetsSchema.exactOptional(),
      quic_initial_rule_list: QuicInitialRulesSchema.exactOptional(),
      tcp_check_rule_list: TcpChecksSchema.exactOptional(),
      tcp_request_rule_list: TcpRequestRulesSchema.exactOptional(),
      tcp_response_rule_list: TcpResponseRulesSchema.exactOptional(),
    }),
  )
  .meta({ description: 'Defaults with all its children resources' })

export type Defaults = z.infer<typeof DefaultsSchema>

export const DefaultsSectionsSchema = z
  .array(DefaultsSchema)
  .meta({ description: 'HAProxy defaults sections array' })

export type DefaultsSections = z.infer<typeof DefaultsSectionsSchema>

export const DeviceAtlasOptionsSchema = z.object({
  json_file: z.string().exactOptional(),
  log_level: z.string().exactOptional(),
  properties_cookie: z.string().exactOptional(),
  separator: z.string().exactOptional(),
})

export type DeviceAtlasOptions = z.infer<typeof DeviceAtlasOptionsSchema>

export const DgramBindSchema = z
  .object({
    address: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    interface: z.string().exactOptional(),
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    name: z.string().regex(/^[^\s]+$/),
    namespace: z.string().exactOptional(),
    port: z.int().min(1).max(65535).nullable().exactOptional(),
    'port-range-end': z.int().min(1).max(65535).nullable().exactOptional(),
    transparent: z.boolean().exactOptional(),
  })
  .meta({ description: 'HAProxy log forward dgram bind configuration' })

export type DgramBind = z.infer<typeof DgramBindSchema>

export const DgramBindsSchema = z
  .array(DgramBindSchema)
  .meta({ description: 'HAProxy dgram bind array' })

export type DgramBinds = z.infer<typeof DgramBindsSchema>

export const EmailAlertsSchema = z
  .array(EmailAlertSchema)
  .meta({ description: 'Email Alerts array (corresponds to email-alert directives)' })

export type EmailAlerts = z.infer<typeof EmailAlertsSchema>

export const EndpointSchema = z
  .object({
    description: z.string().meta({ description: 'Endpoint description' }).exactOptional(),
    title: z.string().meta({ description: 'Endpoint title' }).exactOptional(),
    url: z.string().meta({ description: 'Path to the endpoint' }).exactOptional(),
  })
  .meta({ description: 'Endpoint definition' })

export type Endpoint = z.infer<typeof EndpointSchema>

export const EndpointsSchema = z
  .array(EndpointSchema)
  .meta({ description: 'Collection of endpoints' })

export type Endpoints = z.infer<typeof EndpointsSchema>

export const EnvironmentOptionsSchema = z.object({
  presetenv: z.array(z.object({ name: z.string(), value: z.string() })).exactOptional(),
  resetenv: z
    .string()
    .meta({ description: 'Remove all environment variables except the ones specified' })
    .exactOptional(),
  setenv: z.array(z.object({ name: z.string(), value: z.string() })).exactOptional(),
  unsetenv: z
    .string()
    .meta({ description: 'Removes environment variables specified in arguments' })
    .exactOptional(),
})

export type EnvironmentOptions = z.infer<typeof EnvironmentOptionsSchema>

export const ErrorSchema = z
  .looseObject({ code: z.int().nullable(), message: z.string().nullable() })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) => ['code', 'message'].includes(key) || z.string().safeParse(value).success,
    ),
  )
  .meta({ description: 'API Error' })

export type Error = z.infer<typeof ErrorSchema>

export const FcgiLogStderrSchema = z
  .object({
    address: z.string().exactOptional(),
    facility: z.string().exactOptional(),
    format: z.string().exactOptional(),
    global: z.boolean().exactOptional(),
    len: z.int().exactOptional(),
    level: z.string().exactOptional(),
    minlevel: z.string().exactOptional(),
    sample: z.object({ ranges: z.string(), size: z.int() }).exactOptional(),
  })
  .meta({
    description:
      'Enables logging of STDERR messages that the FastCGI application reports.\nIt is an optional setting. By default, HAProxy Enterprise ignores STDERR messages.',
  })

export type FcgiLogStderr = z.infer<typeof FcgiLogStderrSchema>

export const FcgiPassHeaderSchema = z
  .object({
    cond: z.enum(['if', 'unless']).exactOptional(),
    cond_test: z.string().exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({
    description:
      'Specifies the name of a request header to pass to the FastCGI application.\nOptionally, you can follow it with an ACL-based condition, in which case the FastCGI application evaluates it only if the condition is true.\nMost request headers are already available to the FastCGI application with the prefix "HTTP".\nThus, you only need this directive to pass headers that are purposefully omitted.\nCurrently, the headers "Authorization", "Proxy-Authorization", and hop-by-hop headers are omitted.\nNote that the headers "Content-type" and "Content-length" never pass to the FastCGI application because they are already converted into parameters.',
  })

export type FcgiPassHeader = z.infer<typeof FcgiPassHeaderSchema>

export const FcgiSetParamSchema = z
  .object({
    cond: z.enum(['if', 'unless']).exactOptional(),
    cond_test: z.string().exactOptional(),
    format: z.string().exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({
    description:
      'Sets a FastCGI parameter to pass to this application.\nIts value, defined by <format> can take a formatted string, the same as the log directive.\nOptionally, you can follow it with an ACL-based condition, in which case the FastCGI application evaluates it only if the condition is true.',
  })

export type FcgiSetParam = z.infer<typeof FcgiSetParamSchema>

export const FcgiAppBaseSchema = z
  .object({
    docroot: z
      .string()
      .meta({
        description:
          'Defines the document root on the remote host. The parameter serves to build the default value of FastCGI parameters SCRIPT_FILENAME and PATH_TRANSLATED. It is a mandatory setting.',
      }),
    get_values: z
      .enum(['enabled', 'disabled'])
      .meta({
        description:
          'Enables or disables the retrieval of variables related to connection management.',
      })
      .exactOptional(),
    index: z
      .string()
      .meta({
        description:
          'Defines the script name to append after a URI that ends with a slash ("/") to set the default value for the FastCGI parameter SCRIPT_NAME. It is an optional setting.',
      })
      .exactOptional(),
    keep_conn: z
      .enum(['enabled', 'disabled'])
      .meta({
        description:
          'Tells the FastCGI application whether or not to keep the connection open after it sends a response. If disabled, the FastCGI application closes the connection after responding to this request.',
      })
      .exactOptional(),
    log_stderrs: z.array(FcgiLogStderrSchema).exactOptional(),
    max_reqs: z
      .int()
      .min(1)
      .default(1)
      .meta({
        description:
          'Defines the maximum number of concurrent requests this application can accept. If the FastCGI application retrieves the variable FCGI_MAX_REQS during connection establishment, it can override this option. Furthermore, if the application does not do multiplexing, it will ignore this option.',
      })
      .exactOptional(),
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    mpxs_conns: z
      .enum(['enabled', 'disabled'])
      .meta({
        description:
          'Enables or disables the support of connection multiplexing. If the FastCGI application retrieves the variable FCGI_MPXS_CONNS during connection establishment, it can override this option.',
      })
      .exactOptional(),
    name: z
      .string()
      .regex(/^[^\s]+$/)
      .meta({ description: 'Declares a FastCGI application' }),
    pass_headers: z.array(FcgiPassHeaderSchema).exactOptional(),
    path_info: z
      .string()
      .meta({
        description:
          'Defines a regular expression to extract the script-name and the path-info from the URI.\nThus, <regex> must have two captures: the first to capture the script name, and the second to capture the path- info.\nIf not defined, it does not perform matching on the URI, and does not fill the FastCGI parameters PATH_INFO and PATH_TRANSLATED.',
      })
      .exactOptional(),
    set_params: z.array(FcgiSetParamSchema).exactOptional(),
  })
  .meta({ description: 'HAProxy FastCGI application configuration' })

export type FcgiAppBase = z.infer<typeof FcgiAppBaseSchema>

export const FcgiAppSchema = z
  .intersection(FcgiAppBaseSchema, z.object({ acl_list: AclsSchema.exactOptional() }))
  .meta({ description: 'App with all its children resources' })

export type FcgiApp = z.infer<typeof FcgiAppSchema>

export const FcgiAppsSchema = z.array(FcgiAppSchema)

export type FcgiApps = z.infer<typeof FcgiAppsSchema>

export const FiftyOneDegreesOptionsSchema = z.object({
  cache_size: z.int().exactOptional(),
  data_file: z.string().exactOptional(),
  property_name_list: z.string().exactOptional(),
  property_separator: z.string().exactOptional(),
})

export type FiftyOneDegreesOptions = z.infer<typeof FiftyOneDegreesOptionsSchema>

export const ForceBeSwitchSchema = z
  .object({
    cond: z.enum(['if', 'unless']),
    cond_test: z.string(),
    metadata: z.record(z.string(), z.object({})).exactOptional(),
  })
  .meta({
    description:
      'Allow content switching to select a backend instance even if it is\ndisabled or unpublished. May appear multiple times on a frontend.\n',
  })

export type ForceBeSwitch = z.infer<typeof ForceBeSwitchSchema>

export const ForceBeSwitchesSchema = z.array(ForceBeSwitchSchema)

export type ForceBeSwitches = z.infer<typeof ForceBeSwitchesSchema>

export const MonitorFailSchema = z.object({ cond: z.enum(['if', 'unless']), cond_test: z.string() })

export type MonitorFail = z.infer<typeof MonitorFailSchema>

export const FrontendBaseSchema = z
  .strictObject({
    abortonclose: z.enum(['enabled', 'disabled']).exactOptional(),
    accept_invalid_http_request: z.enum(['enabled', 'disabled']).exactOptional(),
    accept_unsafe_violations_in_http_request: z.enum(['enabled', 'disabled']).exactOptional(),
    backlog: z.int().nullable().exactOptional(),
    clflog: z.boolean().exactOptional(),
    client_fin_timeout: z.int().min(0).nullable().exactOptional(),
    client_hs_timeout: z.int().min(0).nullable().exactOptional(),
    client_timeout: z.int().min(0).nullable().exactOptional(),
    clitcpka: z.enum(['enabled', 'disabled']).exactOptional(),
    clitcpka_cnt: z.int().nullable().exactOptional(),
    clitcpka_idle: z.int().nullable().exactOptional(),
    clitcpka_intvl: z.int().nullable().exactOptional(),
    compression: CompressionSchema.exactOptional(),
    contstats: z.literal('enabled').exactOptional(),
    default_backend: z
      .string()
      .regex(/^[A-Za-z0-9-_.:]+$/)
      .exactOptional(),
    description: z.string().exactOptional(),
    disable_h2_upgrade: z.enum(['enabled', 'disabled']).exactOptional(),
    disabled: z.boolean().exactOptional(),
    dontlog_normal: z.enum(['enabled', 'disabled']).exactOptional(),
    dontlognull: z.enum(['enabled', 'disabled']).exactOptional(),
    email_alert: EmailAlertSchema.exactOptional(),
    enabled: z.boolean().exactOptional(),
    error_files: z.array(ErrorfileSchema).exactOptional(),
    error_log_format: z.string().exactOptional(),
    errorfiles_from_http_errors: z.array(ErrorfilesSchema).exactOptional(),
    errorloc302: ErrorlocSchema.exactOptional(),
    errorloc303: ErrorlocSchema.exactOptional(),
    forwarded: ForwardedSchema.exactOptional(),
    forwardfor: ForwardforSchema.exactOptional(),
    from: z
      .string()
      .regex(/^[A-Za-z0-9-_.:]+$/)
      .exactOptional(),
    guid: z
      .string()
      .regex(/^[A-Za-z0-9-_.:]+$/)
      .exactOptional(),
    h1_case_adjust_bogus_client: z.enum(['enabled', 'disabled']).exactOptional(),
    'http-buffer-request': z.enum(['enabled', 'disabled']).exactOptional(),
    'http-drop-response-trailers': z.enum(['enabled', 'disabled']).exactOptional(),
    http_connection_mode: z
      .enum(['httpclose', 'http-server-close', 'http-keep-alive'])
      .exactOptional(),
    http_ignore_probes: z.enum(['enabled', 'disabled']).exactOptional(),
    http_keep_alive_timeout: z.int().min(0).nullable().exactOptional(),
    http_no_delay: z.enum(['enabled', 'disabled']).exactOptional(),
    http_request_timeout: z.int().min(0).nullable().exactOptional(),
    http_restrict_req_hdr_names: z.enum(['preserve', 'delete', 'reject']).exactOptional(),
    http_use_proxy_header: z.enum(['enabled', 'disabled']).exactOptional(),
    httplog: z.boolean().exactOptional(),
    httpslog: z.enum(['enabled', 'disabled']).exactOptional(),
    id: z.int().nullable().exactOptional(),
    idle_close_on_response: z.enum(['enabled', 'disabled']).exactOptional(),
    independent_streams: z.enum(['enabled', 'disabled']).exactOptional(),
    log_format: z.string().exactOptional(),
    log_format_sd: z.string().exactOptional(),
    log_separate_errors: z.enum(['enabled', 'disabled']).exactOptional(),
    log_steps: z
      .array(z.enum(['accept', 'request', 'connect', 'response', 'close', 'error', 'any']))
      .exactOptional(),
    log_tag: z
      .string()
      .regex(/^[A-Za-z0-9-_.:${}"]+$/)
      .exactOptional(),
    logasap: z.enum(['enabled', 'disabled']).exactOptional(),
    max_session_srv_conns: z.int().min(0).nullable().exactOptional(),
    maxconn: z.int().nullable().exactOptional(),
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    mode: z.enum(['http', 'tcp']).exactOptional(),
    monitor_fail: MonitorFailSchema.exactOptional(),
    monitor_uri: MonitorUriSchema.exactOptional(),
    name: z.string().regex(/^[A-Za-z0-9-_.:]+$/),
    nolinger: z.enum(['enabled', 'disabled']).exactOptional(),
    originalto: OriginaltoSchema.exactOptional(),
    rate_limit_sessions: z.int().min(0).max(4294967295).nullable().exactOptional(),
    socket_stats: z.enum(['enabled', 'disabled']).exactOptional(),
    splice_auto: z.enum(['enabled', 'disabled']).exactOptional(),
    splice_request: z.enum(['enabled', 'disabled']).exactOptional(),
    splice_response: z.enum(['enabled', 'disabled']).exactOptional(),
    stats_options: StatsOptionsSchema.exactOptional(),
    stick_table: ConfigStickTableSchema.exactOptional(),
    tarpit_timeout: z.int().min(0).nullable().exactOptional(),
    tcp_clflog: z.boolean().exactOptional(),
    tcp_smart_accept: z.enum(['enabled', 'disabled']).exactOptional(),
    tcpka: z.enum(['enabled', 'disabled']).exactOptional(),
    tcplog: z.boolean().exactOptional(),
    unique_id_format: z.string().exactOptional(),
    unique_id_header: z.string().exactOptional(),
  })
  .meta({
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
  })

export type FrontendBase = z.infer<typeof FrontendBaseSchema>

export const SslFrontUseSchema = z
  .object({
    allow_0rtt: z.boolean().exactOptional(),
    alpn: z.string().exactOptional(),
    ca_file: z.string().exactOptional(),
    certificate: z
      .string()
      .regex(/^[^\s]+$/)
      .meta({ description: 'Certificate filename' }),
    ciphers: z.string().exactOptional(),
    ciphersuites: z.string().exactOptional(),
    client_sigalgs: z.string().exactOptional(),
    crl_file: z.string().exactOptional(),
    curves: z.string().exactOptional(),
    ecdhe: z.string().exactOptional(),
    issuer: z.string().meta({ description: 'OCSP issuer filename' }).exactOptional(),
    key: z.string().meta({ description: 'Private key filename' }).exactOptional(),
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    no_alpn: z.boolean().exactOptional(),
    no_ca_names: z.boolean().exactOptional(),
    npn: z.string().exactOptional(),
    ocsp: z.string().meta({ description: 'OCSP response filename' }).exactOptional(),
    ocsp_update: z
      .enum(['enabled', 'disabled'])
      .meta({ description: 'Automatic OCSP response update' })
      .exactOptional(),
    sctl: z
      .string()
      .meta({ description: 'Signed Certificate Timestamp List filename' })
      .exactOptional(),
    sigalgs: z.string().exactOptional(),
    ssl_max_ver: z.enum(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3']).exactOptional(),
    ssl_min_ver: z.enum(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3']).exactOptional(),
    verify: z.enum(['none', 'optional', 'required']).exactOptional(),
  })
  .meta({ description: 'Assign a certificate to the current frontend' })

export type SslFrontUse = z.infer<typeof SslFrontUseSchema>

export const SslFrontUsesSchema = z.array(SslFrontUseSchema)

export type SslFrontUses = z.infer<typeof SslFrontUsesSchema>

export const FrontendSchema = z
  .intersection(
    FrontendBaseSchema,
    z.object({
      acl_list: AclsSchema.exactOptional(),
      backend_switching_rule_list: BackendSwitchingRulesSchema.exactOptional(),
      binds: z.record(z.string(), BindSchema).exactOptional(),
      capture_list: CapturesSchema.exactOptional(),
      filter_config_list: FilterConfigsSchema.exactOptional(),
      filter_list: FiltersSchema.exactOptional(),
      filter_rule_list: FilterRulesSchema.exactOptional(),
      filter_sequence_list: FilterSequencesSchema.exactOptional(),
      force_be_switch_list: ForceBeSwitchesSchema.exactOptional(),
      http_after_response_rule_list: HttpAfterResponseRulesSchema.exactOptional(),
      http_error_rule_list: HttpErrorRulesSchema.exactOptional(),
      http_request_rule_list: HttpRequestRulesSchema.exactOptional(),
      http_response_rule_list: HttpResponseRulesSchema.exactOptional(),
      log_target_list: LogTargetsSchema.exactOptional(),
      quic_initial_rule_list: QuicInitialRulesSchema.exactOptional(),
      ssl_front_use_list: SslFrontUsesSchema.exactOptional(),
      tcp_request_rule_list: TcpRequestRulesSchema.exactOptional(),
    }),
  )
  .meta({ description: 'Frontend with all its children resources' })

export type Frontend = z.infer<typeof FrontendSchema>

export const FrontendsSchema = z
  .array(FrontendSchema)
  .meta({ description: 'HAProxy frontends array' })

export type Frontends = z.infer<typeof FrontendsSchema>

export const GeneralFileSchema = z
  .object({
    description: z.string().exactOptional(),
    file: z.string().exactOptional(),
    id: z.string().exactOptional(),
    size: z.int().nullable().meta({ description: 'File size in bytes.' }).exactOptional(),
    storage_name: z.string().exactOptional(),
  })
  .meta({ description: 'General use file' })

export type GeneralFile = z.infer<typeof GeneralFileSchema>

export const GeneralFilesSchema = z
  .array(GeneralFileSchema)
  .meta({ description: 'Array of general use files' })

export type GeneralFiles = z.infer<typeof GeneralFilesSchema>

export const HttpClientOptionsSchema = z.object({
  resolvers_disabled: z.enum(['enabled', 'disabled']).exactOptional(),
  resolvers_id: z.string().exactOptional(),
  resolvers_prefer: z.enum(['ipv4', 'ipv6']).exactOptional(),
  retries: z.int().exactOptional(),
  ssl_ca_file: z.string().exactOptional(),
  ssl_verify: z.enum(['', 'none', 'required']).nullable().exactOptional(),
  timeout_connect: z.int().min(0).nullable().exactOptional(),
})

export type HttpClientOptions = z.infer<typeof HttpClientOptionsSchema>

export const HttpCodesSchema = z.object({ value: z.string().regex(/^[a-zA-Z0-9 +\-,]+$/) })

export type HttpCodes = z.infer<typeof HttpCodesSchema>

export const JwtOptionsSchema = z.object({
  allow_none_alg: z
    .boolean()
    .meta({
      description: 'Allow unsigned JWTs using the none algorithm in the jwt_verify converter.',
    })
    .exactOptional(),
  decrypt_alg_list: z
    .string()
    .meta({
      description:
        'Colon-separated list of allowed JWT decryption algorithms; supports ALL and exclusions prefixed with !.',
    })
    .exactOptional(),
  decrypt_enc_list: z
    .string()
    .meta({
      description:
        'Colon-separated list of allowed JWT encryption algorithms; supports ALL and exclusions prefixed with !.',
    })
    .exactOptional(),
})

export type JwtOptions = z.infer<typeof JwtOptionsSchema>

export const LuaOptionsSchema = z.object({
  load_per_thread: z.string().exactOptional(),
  loads: z.array(z.object({ file: z.string().regex(/^[^\s]+$/) })).exactOptional(),
  prepend_path: z
    .array(
      z.object({
        path: z.string().regex(/^[^\s]+$/),
        type: z.enum(['path', 'cpath']).exactOptional(),
      }),
    )
    .exactOptional(),
})

export type LuaOptions = z.infer<typeof LuaOptionsSchema>

export const OcspUpdateOptionsSchema = z.object({
  disable: z.boolean().nullable().default(false).exactOptional(),
  httpproxy: z
    .object({
      address: z
        .string()
        .regex(/^[^\s]+$/)
        .meta({ examples: ['127.0.0.1'] })
        .exactOptional(),
      port: z
        .int()
        .min(1)
        .max(65535)
        .nullable()
        .meta({ examples: [80] })
        .exactOptional(),
    })
    .exactOptional(),
  maxdelay: z
    .int()
    .nullable()
    .meta({
      description:
        'Sets the maximum interval between two automatic updates of the same OCSP response.This time is expressed in seconds',
    })
    .exactOptional(),
  mindelay: z
    .int()
    .nullable()
    .meta({
      description:
        'Sets the minimum interval between two automatic updates of the same OCSP response. This time is expressed in seconds',
    })
    .exactOptional(),
  mode: z.enum(['enabled', 'disabled']).exactOptional(),
})

export type OcspUpdateOptions = z.infer<typeof OcspUpdateOptionsSchema>

export const PerformanceOptionsSchema = z.object({
  busy_polling: z.boolean().exactOptional(),
  fd_hard_limit: z.int().nullable().exactOptional(),
  max_spread_checks: z.int().min(0).nullable().exactOptional(),
  maxcompcpuusage: z.int().exactOptional(),
  maxcomprate: z
    .int()
    .meta({ description: 'Maximum per-process input compression rate' })
    .exactOptional(),
  maxconn: z.int().exactOptional(),
  maxconnrate: z
    .int()
    .meta({ description: 'Maximum per-process number of concurrent connections' })
    .exactOptional(),
  maxpipes: z.int().exactOptional(),
  maxsessrate: z
    .int()
    .meta({ description: 'Maximum per-process number of sessions per second' })
    .exactOptional(),
  maxzlibmem: z
    .int()
    .meta({ description: 'Maximum amount of RAM in megabytes per process usable by the zlib' })
    .exactOptional(),
  no_memory_trimming: z
    .boolean()
    .meta({ description: 'Disables memory trimming (malloc_trim) on memory shortage or reload' })
    .exactOptional(),
  noepoll: z
    .boolean()
    .meta({ description: 'Disable the use of the "epoll" event polling system on Linux' })
    .exactOptional(),
  noevports: z
    .boolean()
    .meta({
      description:
        'Disable the use of the event ports event polling system on SunOS system derived from Solaris 10 and later',
    })
    .exactOptional(),
  nogetaddrinfo: z
    .boolean()
    .meta({ description: 'Disable the use of getaddrinfo for name resolving' })
    .exactOptional(),
  nokqueue: z
    .boolean()
    .meta({ description: 'Disable the use of the "kqueue" event polling system on BSD' })
    .exactOptional(),
  noktls: z
    .boolean()
    .meta({
      description: 'Disables the use of ktls. It is equivalent to the command line argument "-dT"',
    })
    .exactOptional(),
  nopoll: z
    .boolean()
    .meta({ description: 'Disable the use of the "poll" event polling system' })
    .exactOptional(),
  noreuseport: z.boolean().exactOptional(),
  nosplice: z
    .boolean()
    .meta({ description: 'Disable the use of kernel tcp splicing between sockets on Linux' })
    .exactOptional(),
  profiling_memory: z
    .enum(['enabled', 'disabled'])
    .meta({ description: 'Enable or disables per-function memory profiling' })
    .exactOptional(),
  profiling_tasks: z
    .enum(['auto', 'enabled', 'disabled'])
    .meta({ description: 'Enable or disables per-task CPU profiling' })
    .exactOptional(),
  server_state_base: z
    .string()
    .regex(/^[^\s]+$/)
    .exactOptional(),
  server_state_file: z
    .string()
    .regex(/^[^\s]+$/)
    .exactOptional(),
  spread_checks: z
    .int()
    .meta({ description: 'Add some randomness in the check interval' })
    .exactOptional(),
  thread_hard_limit: z.int().nullable().exactOptional(),
})

export type PerformanceOptions = z.infer<typeof PerformanceOptionsSchema>

export const SslOptionsSchema = z.object({
  acme_scheduler: z.enum(['auto', 'off']).exactOptional(),
  ca_base: z.string().exactOptional(),
  crt_base: z.string().exactOptional(),
  default_bind_ciphers: z.string().exactOptional(),
  default_bind_ciphersuites: z.string().exactOptional(),
  default_bind_client_sigalgs: z.string().exactOptional(),
  default_bind_curves: z.string().exactOptional(),
  default_bind_options: z.string().exactOptional(),
  default_bind_sigalgs: z.string().exactOptional(),
  default_server_ciphers: z.string().exactOptional(),
  default_server_ciphersuites: z.string().exactOptional(),
  default_server_client_sigalgs: z.string().exactOptional(),
  default_server_curves: z.string().exactOptional(),
  default_server_options: z.string().exactOptional(),
  default_server_sigalgs: z.string().exactOptional(),
  dh_param_file: z.string().exactOptional(),
  engines: z
    .array(z.object({ algorithms: z.string().nullable().exactOptional(), name: z.string() }))
    .exactOptional(),
  issuers_chain_path: z.string().exactOptional(),
  key_base: z.string().exactOptional(),
  load_extra_del_ext: z
    .boolean()
    .meta({
      description:
        'Remove the certificate file extension before appending the extra file extension (foobar.crt loads foobar.key instead of foobar.crt.key)',
    })
    .exactOptional(),
  load_extra_files: z.string().exactOptional(),
  maxsslconn: z
    .int()
    .meta({ description: 'Maximum per-process number of concurrent SSL connections' })
    .exactOptional(),
  maxsslrate: z
    .int()
    .meta({ description: 'Maximum per-process number of SSL sessions per second' })
    .exactOptional(),
  mode_async: z.enum(['enabled', 'disabled']).exactOptional(),
  passphrase_cmd: z.string().exactOptional(),
  propquery: z.string().exactOptional(),
  provider: z.string().exactOptional(),
  provider_path: z.string().exactOptional(),
  security_level: z.int().min(0).max(5).nullable().exactOptional(),
  server_verify: z.enum(['none', 'required']).exactOptional(),
  skip_self_issued_ca: z.boolean().exactOptional(),
})

export type SslOptions = z.infer<typeof SslOptionsSchema>

export const TuneBufferOptionsSchema = z.object({
  buffers_limit: z.int().nullable().exactOptional(),
  buffers_reserve: z.int().min(2).exactOptional(),
  bufsize: z.int().exactOptional(),
  bufsize_large: z
    .int()
    .nullable()
    .meta({
      description:
        'Size in bytes of large buffers. By default, support for large buffers is not enabled.',
    })
    .exactOptional(),
  bufsize_small: z
    .int()
    .min(1)
    .nullable()
    .meta({ description: 'Size of small buffers (for memory-restrained situations)' })
    .exactOptional(),
  pipesize: z.int().exactOptional(),
  rcvbuf_backend: z.int().nullable().exactOptional(),
  rcvbuf_client: z.int().nullable().exactOptional(),
  rcvbuf_frontend: z.int().nullable().exactOptional(),
  rcvbuf_server: z.int().nullable().exactOptional(),
  recv_enough: z.int().exactOptional(),
  sndbuf_backend: z.int().nullable().exactOptional(),
  sndbuf_client: z.int().nullable().exactOptional(),
  sndbuf_frontend: z.int().nullable().exactOptional(),
  sndbuf_server: z.int().nullable().exactOptional(),
})

export type TuneBufferOptions = z.infer<typeof TuneBufferOptionsSchema>

export const TuneLuaOptionsSchema = z.object({
  bool_sample_conversion: z.enum(['normal', 'pre-3.1-bug']).exactOptional(),
  burst_timeout: z.int().min(0).nullable().exactOptional(),
  forced_yield: z.int().exactOptional(),
  log_loggers: z.enum(['enabled', 'disabled']).exactOptional(),
  log_stderr: z.enum(['auto', 'enabled', 'disabled']).exactOptional(),
  maxmem: z.int().nullable().exactOptional(),
  openlibs: z
    .string()
    .meta({
      description:
        'Selects which Lua standard libraries are loaded. Accepts "all", "none", or a comma-separated list of: table, io, os, string, math, utf8, package, debug.',
    })
    .exactOptional(),
  service_timeout: z.int().min(0).nullable().exactOptional(),
  session_timeout: z.int().min(0).nullable().exactOptional(),
  task_timeout: z.int().min(0).nullable().exactOptional(),
})

export type TuneLuaOptions = z.infer<typeof TuneLuaOptionsSchema>

export const TuneOptionsSchema = z.object({
  applet_zero_copy_forwarding: z
    .enum(['enabled', 'disabled'])
    .meta({ description: 'Enables of disabled the zero-copy forwarding of data for the applets' })
    .exactOptional(),
  cli_max_payload_size: z
    .int()
    .nullable()
    .meta({
      description: 'Maximum size in bytes allowed for the payload passed to a command on the CLI',
    })
    .exactOptional(),
  comp_maxlevel: z.int().exactOptional(),
  defaults_purge: z.boolean().exactOptional(),
  disable_fast_forward: z.boolean().exactOptional(),
  disable_zero_copy_forwarding: z.boolean().exactOptional(),
  epoll_mask_events: z.array(z.enum(['err', 'hup', 'rdhup'])).exactOptional(),
  events_max_events_at_once: z.int().min(1).max(10000).exactOptional(),
  fail_alloc: z.boolean().exactOptional(),
  fd_edge_triggered: z.enum(['enabled', 'disabled']).exactOptional(),
  glitches_kill_cpu_usage: z.int().min(0).max(100).nullable().exactOptional(),
  h1_be_glitches_threshold: z.int().min(0).exactOptional(),
  h1_fe_glitches_threshold: z.int().min(0).exactOptional(),
  h1_zero_copy_fwd_recv: z
    .enum(['enabled', 'disabled'])
    .meta({
      description: 'enable or disable the zero-copy receives of data for the HTTP/1 multiplexer',
    })
    .exactOptional(),
  h1_zero_copy_fwd_send: z
    .enum(['enabled', 'disabled'])
    .meta({
      description: 'enable or disable the zero-copy sends of data for the HTTP/1 multiplexer',
    })
    .exactOptional(),
  h2_be_glitches_threshold: z
    .int()
    .nullable()
    .meta({ description: 'Automatically kill a backend connection past a number of glitches' })
    .exactOptional(),
  h2_be_initial_window_size: z
    .int()
    .meta({ description: 'Initial window size for outgoing connections' })
    .exactOptional(),
  h2_be_max_concurrent_streams: z
    .int()
    .meta({ description: 'Maximum number of concurrent streams per outgoing connection' })
    .exactOptional(),
  h2_be_max_frames_at_once: z
    .int()
    .meta({
      description:
        'Maximum number of HTTP/2 incoming frames processed at once on a backend connection',
    })
    .exactOptional(),
  h2_be_rxbuf: z
    .int()
    .nullable()
    .meta({ description: 'HTTP/2 receive buffer size for outgoing connections' })
    .exactOptional(),
  h2_fe_glitches_threshold: z
    .int()
    .nullable()
    .meta({ description: 'Automatically kill a frontend connection past a number of glitches' })
    .exactOptional(),
  h2_fe_initial_window_size: z
    .int()
    .meta({ description: 'Initial window size for incoming connections' })
    .exactOptional(),
  h2_fe_max_concurrent_streams: z
    .int()
    .meta({ description: 'Maximum number of concurrent streams per incoming connection' })
    .exactOptional(),
  h2_fe_max_frames_at_once: z
    .int()
    .meta({
      description:
        'Maximum number of HTTP/2 incoming frames processed at once on a frontend connection',
    })
    .exactOptional(),
  h2_fe_max_rst_at_once: z
    .int()
    .meta({
      description:
        'Maximum number of HTTP/2 incoming RST_STREAM frames processed at once on a frontend connection',
    })
    .exactOptional(),
  h2_fe_max_total_streams: z
    .int()
    .nullable()
    .meta({
      description: 'Maximum number of total streams processed per incoming HTTP/2 connection',
    })
    .exactOptional(),
  h2_fe_rxbuf: z
    .int()
    .nullable()
    .meta({ description: 'HTTP/2 receive buffer size for incoming connections' })
    .exactOptional(),
  h2_header_table_size: z.int().max(65535).exactOptional(),
  h2_initial_window_size: z.int().nullable().exactOptional(),
  h2_log_errors: z
    .enum(['none', 'connection', 'stream'])
    .meta({ description: 'Level of HTTP/2 demultiplexer errors that will generate a log' })
    .exactOptional(),
  h2_max_concurrent_streams: z.int().exactOptional(),
  h2_max_frame_size: z.int().exactOptional(),
  h2_zero_copy_fwd_send: z
    .enum(['enabled', 'disabled'])
    .meta({
      description: 'enable or disable the zero-copy sends of data for the HTTP/2 multiplexer',
    })
    .exactOptional(),
  http_cookielen: z.int().exactOptional(),
  http_logurilen: z.int().exactOptional(),
  http_maxhdr: z.int().min(1).max(32767).exactOptional(),
  idle_pool_shared: z.enum(['enabled', 'disabled', 'full']).exactOptional(),
  idletimer: z.int().min(0).max(65535).nullable().exactOptional(),
  listener_default_shards: z.enum(['by-process', 'by-thread', 'by-group']).exactOptional(),
  listener_multi_queue: z.enum(['enabled', 'disabled']).exactOptional(),
  max_checks_per_thread: z.int().nullable().exactOptional(),
  max_rules_at_once: z.int().min(0).nullable().exactOptional(),
  maxaccept: z.int().exactOptional(),
  maxpollevents: z.int().exactOptional(),
  maxrewrite: z.int().exactOptional(),
  memory_hot_size: z.int().nullable().exactOptional(),
  notsent_lowat_client: z.int().nullable().exactOptional(),
  notsent_lowat_server: z.int().nullable().exactOptional(),
  pattern_cache_size: z.int().nullable().exactOptional(),
  peers_max_updates_at_once: z
    .int()
    .meta({ description: 'Maximum number of stick-table updates at once' })
    .exactOptional(),
  pool_high_fd_ratio: z.int().exactOptional(),
  pool_low_fd_ratio: z.int().exactOptional(),
  pt_zero_copy_forwarding: z
    .enum(['enabled', 'disabled'])
    .meta({
      description:
        'enable or disable the zero-copy forwarding of data for the pass-through multiplexer',
    })
    .exactOptional(),
  renice_runtime: z
    .int()
    .min(-20)
    .max(19)
    .nullable()
    .meta({ description: 'Scheduling priority applied after the configuration parsing' })
    .exactOptional(),
  renice_startup: z
    .int()
    .min(-20)
    .max(19)
    .nullable()
    .meta({ description: 'Scheduling priority applied before the rest of the configuration' })
    .exactOptional(),
  ring_queues: z
    .int()
    .nullable()
    .meta({ description: 'Number of write queues in front of ring buffers' })
    .exactOptional(),
  runqueue_depth: z.int().exactOptional(),
  sched_low_latency: z.enum(['enabled', 'disabled']).exactOptional(),
  stick_counters: z.int().nullable().exactOptional(),
  streams_elasticity: z
    .int()
    .min(0)
    .nullable()
    .meta({
      description:
        'Target ratio of streams per frontend connection relative to the maximum number of concurrent connections',
    })
    .exactOptional(),
  takeover_other_tg_connections: z.enum(['none', 'restricted', 'full']).exactOptional(),
})

export type TuneOptions = z.infer<typeof TuneOptionsSchema>

export const TuneQuicOptionsSchema = z.object({
  be_cc_cubic_min_losses: z
    .int()
    .min(1)
    .nullable()
    .meta({
      description:
        'Number of lost packets needed for Cubic to consider a loss event on QUIC backend connections',
    })
    .exactOptional(),
  be_cc_hystart: z
    .enum(['enabled', 'disabled'])
    .meta({
      description: 'Enables or disables the HyStart++ algorithm on QUIC backend connections',
    })
    .exactOptional(),
  be_cc_max_frame_loss: z
    .int()
    .nullable()
    .meta({
      description:
        'Number of times a single QUIC frame can be marked as lost before a backend connection is closed',
    })
    .exactOptional(),
  be_cc_max_win_size: z
    .int()
    .nullable()
    .meta({ description: 'Maximum congestion window size of a QUIC backend connection' })
    .exactOptional(),
  be_cc_reorder_ratio: z
    .int()
    .min(0)
    .max(100)
    .nullable()
    .meta({
      description: 'Ratio applied to the packet reordering threshold on QUIC backend connections',
    })
    .exactOptional(),
  be_max_idle_timeout: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'QUIC max_idle_timeout transport parameter on the backend side' })
    .exactOptional(),
  be_sec_glitches_threshold: z
    .int()
    .nullable()
    .meta({ description: 'Automatically kill a QUIC backend connection past a number of glitches' })
    .exactOptional(),
  be_stream_data_ratio: z
    .int()
    .min(0)
    .max(100)
    .nullable()
    .meta({
      description:
        'Limit of the data bytes in flight per stream, as a percentage of the QUIC backend stream rxbuf',
    })
    .exactOptional(),
  be_stream_max_concurrent: z
    .int()
    .nullable()
    .meta({
      description: 'Maximum number of concurrent bidirectional streams per QUIC backend connection',
    })
    .exactOptional(),
  be_stream_rxbuf: z
    .int()
    .nullable()
    .meta({ description: 'Limit of the data bytes in flight over a QUIC backend connection' })
    .exactOptional(),
  be_tx_pacing: z
    .enum(['enabled', 'disabled'])
    .meta({ description: 'Enables or disables pacing for QUIC emission on the backend side' })
    .exactOptional(),
  be_tx_udp_gso: z
    .enum(['enabled', 'disabled'])
    .meta({ description: 'Enables or disables UDP GSO for QUIC emission on the backend side' })
    .exactOptional(),
  fe_cc_cubic_min_losses: z
    .int()
    .min(1)
    .nullable()
    .meta({
      description:
        'Number of lost packets needed for Cubic to consider a loss event on QUIC frontend connections',
    })
    .exactOptional(),
  fe_cc_hystart: z
    .enum(['enabled', 'disabled'])
    .meta({
      description: 'Enables or disables the HyStart++ algorithm on QUIC frontend connections',
    })
    .exactOptional(),
  fe_cc_max_frame_loss: z
    .int()
    .nullable()
    .meta({
      description:
        'Number of times a single QUIC frame can be marked as lost before a frontend connection is closed',
    })
    .exactOptional(),
  fe_cc_max_win_size: z
    .int()
    .nullable()
    .meta({ description: 'Maximum congestion window size of a QUIC frontend connection' })
    .exactOptional(),
  fe_cc_reorder_ratio: z
    .int()
    .min(0)
    .max(100)
    .nullable()
    .meta({
      description: 'Ratio applied to the packet reordering threshold on QUIC frontend connections',
    })
    .exactOptional(),
  fe_max_idle_timeout: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'QUIC max_idle_timeout transport parameter on the frontend side' })
    .exactOptional(),
  fe_sec_glitches_threshold: z
    .int()
    .nullable()
    .meta({
      description: 'Automatically kill a QUIC frontend connection past a number of glitches',
    })
    .exactOptional(),
  fe_sec_retry_threshold: z
    .int()
    .nullable()
    .meta({
      description:
        'Number of half open connections past which QUIC Retry is enabled on all listeners',
    })
    .exactOptional(),
  fe_sock_per_conn: z
    .enum(['default-on', 'force-off'])
    .meta({
      description:
        'Whether QUIC frontend connections allocate a dedicated socket or share the listener one',
    })
    .exactOptional(),
  fe_stream_data_ratio: z
    .int()
    .min(0)
    .max(100)
    .nullable()
    .meta({
      description:
        'Limit of the data bytes in flight per stream, as a percentage of the QUIC frontend stream rxbuf',
    })
    .exactOptional(),
  fe_stream_max_concurrent: z
    .int()
    .nullable()
    .meta({
      description:
        'Maximum number of concurrent bidirectional streams per QUIC frontend connection',
    })
    .exactOptional(),
  fe_stream_rxbuf: z
    .int()
    .nullable()
    .meta({ description: 'Limit of the data bytes in flight over a QUIC frontend connection' })
    .exactOptional(),
  fe_tx_pacing: z
    .enum(['enabled', 'disabled'])
    .meta({ description: 'Enables or disables pacing for QUIC emission on the frontend side' })
    .exactOptional(),
  fe_tx_udp_gso: z
    .enum(['enabled', 'disabled'])
    .meta({ description: 'Enables or disables UDP GSO for QUIC emission on the frontend side' })
    .exactOptional(),
  frontend_max_idle_timeout: z
    .int()
    .min(0)
    .nullable()
    .meta({
      description:
        'This field is deprecated in favor of fe_max_idle_timeout, which takes precedence when both are set, and will be removed in a future release',
    })
    .exactOptional(),
  frontend_max_streams_bidi: z
    .int()
    .nullable()
    .meta({
      description:
        'This field is deprecated in favor of fe_stream_max_concurrent, which takes precedence when both are set, and will be removed in a future release',
    })
    .exactOptional(),
  frontend_max_tx_memory: z
    .int()
    .nullable()
    .meta({
      description:
        'This field is deprecated in favor of mem_tx_max, which takes precedence when both are set, and will be removed in a future release',
    })
    .exactOptional(),
  frontend_stream_max_total: z
    .int()
    .nullable()
    .meta({
      description:
        'Maximum number of requests handled by a single QUIC frontend connection before graceful shutdown',
    })
    .exactOptional(),
  listen: z
    .enum(['enabled', 'disabled'])
    .meta({
      description:
        'Enables or disables the QUIC listeners, which are still created when disabled but do not receive datagrams',
    })
    .exactOptional(),
  max_frame_loss: z
    .int()
    .nullable()
    .meta({
      description:
        'This field is deprecated in favor of fe_cc_max_frame_loss, which takes precedence when both are set, and will be removed in a future release',
    })
    .exactOptional(),
  mem_tx_max: z
    .int()
    .nullable()
    .meta({ description: 'Maximum amount of memory usable by the QUIC stack for emission' })
    .exactOptional(),
  reorder_ratio: z
    .int()
    .min(0)
    .max(100)
    .nullable()
    .meta({
      description:
        'This field is deprecated in favor of fe_cc_reorder_ratio, which takes precedence when both are set, and will be removed in a future release',
    })
    .exactOptional(),
  retry_threshold: z
    .int()
    .nullable()
    .meta({
      description:
        'This field is deprecated in favor of fe_sec_retry_threshold, which takes precedence when both are set, and will be removed in a future release',
    })
    .exactOptional(),
  sec_stateless_reset_rate: z
    .int()
    .nullable()
    .meta({
      description:
        'Maximum number of QUIC Stateless Reset packets emitted per second across all threads',
    })
    .exactOptional(),
  socket_owner: z
    .enum(['listener', 'connection'])
    .meta({
      description:
        'This field is deprecated in favor of fe_sock_per_conn, which takes precedence when both are set, and will be removed in a future release. The value connection maps to default-on and listener to force-off',
    })
    .exactOptional(),
  zero_copy_fwd_send: z
    .enum(['enabled', 'disabled'])
    .meta({ description: 'Enables or disables the zero-copy sends for the QUIC multiplexer' })
    .exactOptional(),
})

export type TuneQuicOptions = z.infer<typeof TuneQuicOptionsSchema>

export const TuneSslOptionsSchema = z.object({
  cachesize: z.int().nullable().exactOptional(),
  capture_buffer_size: z.int().nullable().exactOptional(),
  certificate_compression: z.enum(['auto', 'disabled']).exactOptional(),
  ctx_cache_size: z.int().exactOptional(),
  default_dh_param: z.int().exactOptional(),
  force_private_cache: z.boolean().exactOptional(),
  hard_maxrecord: z.int().min(0).max(2147483647).nullable().exactOptional(),
  keylog: z.enum(['enabled', 'disabled']).exactOptional(),
  lifetime: z.int().min(0).nullable().exactOptional(),
  maxrecord: z.int().nullable().exactOptional(),
  ocsp_update_max_delay: z
    .int()
    .nullable()
    .meta({
      description: 'SSL Maximum Interval Between Two Automatic Updates of the same OCSP Response',
    })
    .exactOptional(),
  ocsp_update_min_delay: z
    .int()
    .nullable()
    .meta({
      description: 'SSL Minimum Interval Between Two Automatic Updates of the same OCSP Response',
    })
    .exactOptional(),
})

export type TuneSslOptions = z.infer<typeof TuneSslOptionsSchema>

export const TuneVarsOptionsSchema = z.object({
  global_max_size: z.int().nullable().exactOptional(),
  proc_max_size: z.int().nullable().exactOptional(),
  reqres_max_size: z.int().nullable().exactOptional(),
  sess_max_size: z.int().nullable().exactOptional(),
  txn_max_size: z.int().nullable().exactOptional(),
})

export type TuneVarsOptions = z.infer<typeof TuneVarsOptionsSchema>

export const TuneZlibOptionsSchema = z.object({
  memlevel: z.int().min(1).max(9).exactOptional(),
  windowsize: z.int().min(8).max(15).exactOptional(),
})

export type TuneZlibOptions = z.infer<typeof TuneZlibOptionsSchema>

export const WurflOptionsSchema = z.object({
  cache_size: z.int().meta({ description: 'Sets the WURFL Useragent cache size' }).exactOptional(),
  data_file: z.string().meta({ description: 'The path of the WURFL data file' }).exactOptional(),
  information_list: z
    .string()
    .meta({ description: 'A space-delimited list of WURFL capabilities' })
    .exactOptional(),
  information_list_separator: z
    .string()
    .meta({
      description:
        'A char that will be used to separate values in a response header containing WURFL results',
    })
    .exactOptional(),
  patch_file: z.string().meta({ description: 'A list of WURFL patch file paths' }).exactOptional(),
})

export type WurflOptions = z.infer<typeof WurflOptionsSchema>

export const GlobalBaseSchema = z
  .strictObject({
    chroot: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    close_spread_time: z.int().min(0).nullable().exactOptional(),
    cluster_secret: z.string().exactOptional(),
    cpu_affinity: z
      .object({
        affinity: z.enum(['per-core', 'per-group', 'auto', 'per-thread', 'per-ccx']),
        argument: z
          .enum(['auto', 'loose'])
          .meta({ description: 'Optional argument used together with the per-group affinity.' })
          .exactOptional(),
      })
      .meta({
        description:
          'Defines how threads are bound to cpus. Mirrors the HAProxy 3.4 cpu-affinity directive.\n',
      })
      .exactOptional(),
    cpu_maps: z.array(z.object({ cpu_set: z.string(), process: z.string() })).exactOptional(),
    cpu_policy: z
      .enum([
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
      ])
      .exactOptional(),
    cpu_set: z
      .array(
        z.object({
          directive: z.enum([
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
          set: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    daemon: z.boolean().exactOptional(),
    debug_options: DebugOptionsSchema.exactOptional(),
    default_path: z
      .object({
        path: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
        type: z.enum(['current', 'config', 'parent', 'origin']),
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Text that describes the instance' })
      .exactOptional(),
    device_atlas_options: DeviceAtlasOptionsSchema.exactOptional(),
    dns_accept_family: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    environment_options: EnvironmentOptionsSchema.exactOptional(),
    expose_deprecated_directives: z.boolean().exactOptional(),
    expose_experimental_directives: z.boolean().exactOptional(),
    external_check: z.boolean().exactOptional(),
    fifty_one_degrees_options: FiftyOneDegreesOptionsSchema.exactOptional(),
    filter_api: z.enum(['default', 'downgrade-to-legacy']).exactOptional(),
    force_cfg_parser_pause: z
      .int()
      .min(0)
      .nullable()
      .meta({ description: 'Pause the configuration parser to simulate long reloads' })
      .exactOptional(),
    gid: z.int().exactOptional(),
    grace: z
      .int()
      .min(0)
      .nullable()
      .meta({ description: 'Defines a delay between SIGUSR1 and real soft-stop' })
      .exactOptional(),
    group: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    h1_accept_payload_with_any_method: z.boolean().exactOptional(),
    h1_case_adjust: z.array(z.object({ from: z.string(), to: z.string() })).exactOptional(),
    h1_case_adjust_file: z.string().exactOptional(),
    h1_do_not_close_on_insecure_transfer_encoding: z.boolean().exactOptional(),
    h2_workaround_bogus_websocket_clients: z.boolean().exactOptional(),
    hard_stop_after: z.int().min(0).nullable().exactOptional(),
    harden: z
      .object({
        reject_privileged_ports: z
          .object({
            quic: z.enum(['enabled', 'disabled']).exactOptional(),
            tcp: z.enum(['enabled', 'disabled']).exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    http_client_options: HttpClientOptionsSchema.exactOptional(),
    http_err_codes: z
      .array(HttpCodesSchema)
      .meta({
        description: 'Replace, reduce or extend the list of status codes that define an error',
      })
      .exactOptional(),
    http_fail_codes: z
      .array(HttpCodesSchema)
      .meta({
        description: 'Replace, reduce or extend the list of status codes that define a failure',
      })
      .exactOptional(),
    insecure_fork_wanted: z.boolean().exactOptional(),
    insecure_setuid_wanted: z.boolean().exactOptional(),
    jwt_options: JwtOptionsSchema.exactOptional(),
    limited_quic: z.boolean().exactOptional(),
    localpeer: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    log_send_hostname: z
      .object({
        enabled: z.enum(['enabled', 'disabled']),
        param: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
      })
      .exactOptional(),
    log_tag: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    lua_options: LuaOptionsSchema.exactOptional(),
    'master-worker': z.boolean().exactOptional(),
    max_threads_per_group: z
      .int()
      .min(1)
      .nullable()
      .meta({
        description:
          'Defines the maximum number of threads in a thread group. The minimum value is\n1 and the maximum value is 64 on 64-bit systems (32 on 32-bit systems).\n',
      })
      .exactOptional(),
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    mworker_max_reloads: z
      .int()
      .min(0)
      .nullable()
      .meta({ description: 'The number of times a worker can survive a reload' })
      .exactOptional(),
    nbthread: z.int().exactOptional(),
    no_quic: z
      .boolean()
      .meta({ description: 'Disable the use of the QUIC protocol' })
      .exactOptional(),
    node: z.string().exactOptional(),
    numa_cpu_mapping: z.enum(['enabled', 'disabled']).exactOptional(),
    ocsp_update_options: OcspUpdateOptionsSchema.exactOptional(),
    performance_options: PerformanceOptionsSchema.exactOptional(),
    pidfile: z.string().exactOptional(),
    pp2_never_send_local: z.boolean().exactOptional(),
    prealloc_fd: z.boolean().exactOptional(),
    runtime_apis: z
      .array(
        z.intersection(
          BindParamsSchema,
          z.object({
            address: z.string().regex(/^[^\s]+$/),
            name: z
              .string()
              .regex(/^[^\s]+$/)
              .exactOptional(),
          }),
        ),
      )
      .exactOptional(),
    set_dumpable: z.boolean().exactOptional(),
    set_var: z.array(z.object({ expr: z.string(), name: z.string() })).exactOptional(),
    set_var_fmt: z.array(z.object({ format: z.string(), name: z.string() })).exactOptional(),
    setcap: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    shm_stats_file: z
      .string()
      .regex(/^[^\s]+$/)
      .meta({ description: 'Shared Memory Statistics File (EXPERIMENTAL)' })
      .exactOptional(),
    shm_stats_file_max_objects: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          'Maximum number of objects the shared memory used for shared counters will be able to store per thread group. (EXPERIMENTAL)',
      })
      .exactOptional(),
    ssl_options: SslOptionsSchema.exactOptional(),
    stats_calculate_max_counters: z
      .enum(['enabled', 'disabled'])
      .meta({
        description:
          'Activates or deactivates the calculation of stats max counters.\nDefaults to enabled in HAProxy.\n',
      })
      .exactOptional(),
    stats_file: z.string().exactOptional(),
    stats_maxconn: z.int().nullable().exactOptional(),
    stats_timeout: z.int().min(0).nullable().exactOptional(),
    strict_limits: z.boolean().exactOptional(),
    thread_group_lines: z
      .array(z.object({ group: z.string(), num_or_range: z.string() }))
      .exactOptional(),
    thread_groups: z.int().exactOptional(),
    tune_buffer_options: TuneBufferOptionsSchema.exactOptional(),
    tune_lua_options: TuneLuaOptionsSchema.exactOptional(),
    tune_options: TuneOptionsSchema.exactOptional(),
    tune_quic_options: TuneQuicOptionsSchema.exactOptional(),
    tune_ssl_options: TuneSslOptionsSchema.exactOptional(),
    tune_vars_options: TuneVarsOptionsSchema.exactOptional(),
    tune_zlib_options: TuneZlibOptionsSchema.exactOptional(),
    uid: z.int().exactOptional(),
    ulimit_n: z.int().exactOptional(),
    user: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    warn_blocked_traffic_after: z
      .int()
      .min(1)
      .nullable()
      .meta({ description: 'Delay after which a stuck task triggers a warning' })
      .exactOptional(),
    wurfl_options: WurflOptionsSchema.exactOptional(),
  })
  .meta({ description: 'HAProxy global configuration' })

export type GlobalBase = z.infer<typeof GlobalBaseSchema>

export const GlobalSchema = z
  .intersection(GlobalBaseSchema, z.object({ log_target_list: LogTargetsSchema.exactOptional() }))
  .meta({ description: 'Frontend with all its children resources' })

export type Global = z.infer<typeof GlobalSchema>

export const GroupSchema = z
  .object({
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    name: z.string().regex(/^[A-Za-z0-9-_.:${}"]+$/),
    users: z.string().exactOptional(),
  })
  .meta({ description: 'HAProxy userlist group' })

export type Group = z.infer<typeof GroupSchema>

export const GroupsSchema = z
  .array(GroupSchema)
  .meta({ description: 'HAProxy userlist groups array' })

export type Groups = z.infer<typeof GroupsSchema>

export const HealthSchema = z.object({ haproxy: z.enum(['up', 'down', 'unknown']).exactOptional() })

export type Health = z.infer<typeof HealthSchema>

export const HealthCheckSchema = z.object({})

export type HealthCheck = z.infer<typeof HealthCheckSchema>

export const HealthChecksSchema = z.array(HealthCheckSchema)

export type HealthChecks = z.infer<typeof HealthChecksSchema>

export const HealthcheckBaseSchema = z
  .object({
    httpchk_params: HttpchkParamsSchema.exactOptional(),
    mysql_check_params: MysqlCheckParamsSchema.exactOptional(),
    name: z.string().regex(/^[A-Za-z0-9-_.:]+$/),
    pgsql_check_params: PgsqlCheckParamsSchema.exactOptional(),
    smtpchk_params: SmtpchkParamsSchema.exactOptional(),
    type: z
      .enum([
        'httpchk',
        'ldap-check',
        'mysql-check',
        'pgsql-check',
        'redis-check',
        'smtpchk',
        'spop-check',
        'ssl-hello-chk',
        'tcp-check',
      ])
      .exactOptional(),
  })
  .meta({ description: "HealthCheck with all it's children resources" })

export type HealthcheckBase = z.infer<typeof HealthcheckBaseSchema>

export const HealthcheckSchema = z
  .intersection(
    HealthcheckBaseSchema,
    z.object({
      http_check_list: HttpChecksSchema.exactOptional(),
      tcp_check_list: TcpChecksSchema.exactOptional(),
    }),
  )
  .meta({ description: "HealthCheck with all it's children resources" })

export type Healthcheck = z.infer<typeof HealthcheckSchema>

export const HealthchecksSchema = z
  .array(HealthcheckSchema)
  .meta({ description: 'HAProxy healthchecks array' })

export type Healthchecks = z.infer<typeof HealthchecksSchema>

export const HttpErrorsSectionSchema = z
  .strictObject({
    error_files: z.array(ErrorfileSchema),
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    name: z.string().regex(/^[A-Za-z0-9-_]+$/),
  })
  .meta({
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
  })

export type HttpErrorsSection = z.infer<typeof HttpErrorsSectionSchema>

export const HttpErrorsSectionsSchema = z
  .array(HttpErrorsSectionSchema)
  .meta({ description: 'An array of HAProxy http-error sections' })

export type HttpErrorsSections = z.infer<typeof HttpErrorsSectionsSchema>

export const HttpHardeningSchema = z
  .object({
    all: z
      .enum(['on', 'off'])
      .meta({ description: 'Enables or disables every hardening check.' })
      .exactOptional(),
    all_delete: z
      .enum(['on', 'off'])
      .meta({ description: 'Enables or disables every delete check.' })
      .exactOptional(),
    all_reject: z
      .enum(['on', 'off'])
      .meta({ description: 'Enables or disables every reject check.' })
      .exactOptional(),
    delete_all_trailer_fields: z
      .enum(['on', 'off'])
      .meta({ description: 'Deletes all trailer fields.' })
      .exactOptional(),
    delete_underscore_in_header_name: z
      .enum(['on', 'off'])
      .meta({ description: 'Deletes header fields whose name contains an underscore.' })
      .exactOptional(),
    delete_underscore_in_trailer_name: z
      .enum(['on', 'off'])
      .meta({ description: 'Deletes trailer fields whose name contains an underscore.' })
      .exactOptional(),
    delete_unregistered_header_fields: z
      .enum(['on', 'off'])
      .meta({ description: 'Deletes unregistered header fields.' })
      .exactOptional(),
    delete_unregistered_trailer_fields: z
      .enum(['on', 'off'])
      .meta({ description: 'Deletes unregistered trailer fields.' })
      .exactOptional(),
    from: z
      .string()
      .regex(/^[A-Za-z0-9-_.:]+$/)
      .meta({ description: 'Profile whose settings are copied when this profile is declared.' })
      .exactOptional(),
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    name: z
      .string()
      .regex(/^[A-Za-z0-9-_.:]+$/)
      .meta({
        description:
          'Name of the HTTP hardening profile. The reserved name "auto" cannot be declared.',
      }),
    reject_content_length_leading_zero: z
      .enum(['on', 'off'])
      .meta({ description: 'Rejects a Content-Length value with a leading zero.' })
      .exactOptional(),
    reject_content_length_with_te: z
      .enum(['on', 'off'])
      .meta({
        description: 'Rejects a message carrying both Content-Length and Transfer-Encoding.',
      })
      .exactOptional(),
    reject_ctl_in_header_trailer: z
      .enum(['on', 'off'])
      .meta({ description: 'Rejects control characters in header or trailer values.' })
      .exactOptional(),
    reject_duplicate_host_header: z
      .enum(['on', 'off'])
      .meta({ description: 'Rejects duplicate Host headers.' })
      .exactOptional(),
    reject_header_trailer_folding: z
      .enum(['on', 'off'])
      .meta({ description: 'Rejects folded header or trailer lines.' })
      .exactOptional(),
    reject_lowercase_method: z
      .enum(['on', 'off'])
      .meta({ description: 'Rejects methods containing lowercase characters.' })
      .exactOptional(),
    reject_underscore_in_header_name: z
      .enum(['on', 'off'])
      .meta({ description: 'Rejects header names containing an underscore.' })
      .exactOptional(),
    reject_underscore_in_trailer_name: z
      .enum(['on', 'off'])
      .meta({ description: 'Rejects trailer names containing an underscore.' })
      .exactOptional(),
  })
  .meta({ description: 'Defines a named HTTP hardening profile.' })

export type HttpHardening = z.infer<typeof HttpHardeningSchema>

export const HttpHardeningsSchema = z
  .array(HttpHardeningSchema)
  .meta({ description: 'List of HTTP hardening profiles' })

export type HttpHardenings = z.infer<typeof HttpHardeningsSchema>

export const InfoSchema = z
  .object({
    api: z
      .object({
        build_date: z.iso
          .datetime({ offset: true })
          .meta({ description: 'HAProxy Dataplane API build date' })
          .exactOptional(),
        version: z
          .string()
          .meta({ description: 'HAProxy Dataplane API version string' })
          .exactOptional(),
      })
      .exactOptional(),
    system: z
      .object({
        cpu_info: z
          .object({
            model: z.string().exactOptional(),
            num_cpus: z.int().meta({ description: 'Number of logical CPUs' }).exactOptional(),
          })
          .exactOptional(),
        hostname: z
          .string()
          .meta({ description: 'Hostname where the HAProxy is running' })
          .exactOptional(),
        mem_info: z
          .object({
            dataplaneapi_memory: z.int().exactOptional(),
            free_memory: z.int().exactOptional(),
            total_memory: z.int().exactOptional(),
          })
          .exactOptional(),
        os_string: z.string().meta({ description: 'OS string' }).exactOptional(),
        time: z
          .int()
          .meta({ description: 'Current time in milliseconds since Epoch.' })
          .exactOptional(),
        uptime: z.int().nullable().meta({ description: 'System uptime' }).exactOptional(),
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type Info = z.infer<typeof InfoSchema>

export const LogForwardBaseSchema = z
  .strictObject({
    'assume-rfc6587-ntf': z.boolean().exactOptional(),
    backlog: z.int().nullable().exactOptional(),
    'dont-parse-log': z.boolean().exactOptional(),
    host: z
      .enum(['append', 'fill', 'keep', 'replace'])
      .meta({ description: 'How the host field is handled when forwarding logs' })
      .exactOptional(),
    maxconn: z.int().nullable().exactOptional(),
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    name: z.string().regex(/^[A-Za-z0-9-_.:]+$/),
    timeout_client: z.int().min(0).max(2147483647).nullable().exactOptional(),
  })
  .meta({ description: 'HAProxy log forward configuration' })

export type LogForwardBase = z.infer<typeof LogForwardBaseSchema>

export const LogForwardSchema = z
  .intersection(
    LogForwardBaseSchema,
    z.object({
      binds: z.record(z.string(), BindSchema).exactOptional(),
      dgram_binds: z.record(z.string(), DgramBindSchema).exactOptional(),
      log_target_list: LogTargetsSchema.exactOptional(),
    }),
  )
  .meta({ description: 'LogForward with all its children resources' })

export type LogForward = z.infer<typeof LogForwardSchema>

export const LogForwardsSchema = z
  .array(LogForwardSchema)
  .meta({ description: 'HAProxy log forwards array' })

export type LogForwards = z.infer<typeof LogForwardsSchema>

export const LogProfileStepSchema = z
  .object({
    drop: z
      .enum(['enabled', 'disabled'])
      .meta({ description: 'If enabled, no log shall be emitted for the given step.' })
      .exactOptional(),
    format: z
      .string()
      .meta({
        description: 'Override "log-format" or "error-log-format" strings depending on the step.',
      })
      .exactOptional(),
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    sd: z.string().meta({ description: 'Override the "log-format-sd" string.' }).exactOptional(),
    step: z
      .enum([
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
      ])
      .meta({ description: 'Logging step name.' }),
  })
  .meta({ description: 'Defines what to log for a given step.' })

export type LogProfileStep = z.infer<typeof LogProfileStepSchema>

export const LogProfileStepsSchema = z
  .array(LogProfileStepSchema)
  .meta({ description: 'List of steps where to override the logging.' })

export type LogProfileSteps = z.infer<typeof LogProfileStepsSchema>

export const LogProfileSchema = z
  .object({
    log_tag: z
      .string()
      .meta({ description: 'Override syslog log tag set by other "log-tag" directives.' })
      .exactOptional(),
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    name: z.string().min(1).meta({ description: 'Name of the logging profile.' }),
    steps: LogProfileStepsSchema.exactOptional(),
  })
  .meta({ description: 'Defines a logging profile for one or more steps.' })

export type LogProfile = z.infer<typeof LogProfileSchema>

export const LogProfilesSchema = z
  .array(LogProfileSchema)
  .meta({ description: 'List of Logging Profiles' })

export type LogProfiles = z.infer<typeof LogProfilesSchema>

export const LoggersSectionBaseSchema = z
  .strictObject({
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    name: z.string().regex(/^[A-Za-z0-9-_.:]+$/),
  })
  .meta({
    description:
      'A named group of log targets. It is referenced by name from the log\ntargets of other sections and from the do-log action.\n',
  })

export type LoggersSectionBase = z.infer<typeof LoggersSectionBaseSchema>

export const LoggersSectionSchema = z
  .intersection(
    LoggersSectionBaseSchema,
    z.object({ log_target_list: LogTargetsSchema.exactOptional() }),
  )
  .meta({ description: 'Loggers section with all its children resources' })

export type LoggersSection = z.infer<typeof LoggersSectionSchema>

export const LoggersSectionsSchema = z
  .array(LoggersSectionSchema)
  .meta({ description: 'HAProxy loggers sections array' })

export type LoggersSections = z.infer<typeof LoggersSectionsSchema>

export const MailerEntrySchema = z
  .object({
    address: z.string().regex(/^\S+$/),
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    name: z.string().regex(/^[A-Za-z0-9-_${}"]+$/),
    port: z.int().min(1).max(65535),
  })
  .meta({ description: 'Mailer entry of a Mailers section' })

export type MailerEntry = z.infer<typeof MailerEntrySchema>

export const MailerEntriesSchema = z
  .array(MailerEntrySchema)
  .meta({ description: 'HAProxy mailer entries' })

export type MailerEntries = z.infer<typeof MailerEntriesSchema>

export const MailersSectionBaseSchema = z
  .strictObject({
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    name: z.string().regex(/^[A-Za-z0-9-_]+$/),
    timeout: z
      .int()
      .min(0)
      .nullable()
      .meta({ description: 'Timeout to send an email in milliseconds' })
      .exactOptional(),
  })
  .meta({ description: 'A list of SMTP servers used by HAProxy to send emails.' })

export type MailersSectionBase = z.infer<typeof MailersSectionBaseSchema>

export const MailersSectionSchema = z
  .intersection(
    MailersSectionBaseSchema,
    z.object({ mailer_entries: z.record(z.string(), MailerEntrySchema).exactOptional() }),
  )
  .meta({ description: 'MailersSection with all its children resources' })

export type MailersSection = z.infer<typeof MailersSectionSchema>

export const MailersSectionsSchema = z
  .array(MailersSectionSchema)
  .meta({ description: 'HAProxy mailers_section array' })

export type MailersSections = z.infer<typeof MailersSectionsSchema>

export const MapSchema = z
  .object({
    description: z.string().exactOptional(),
    file: z.string().exactOptional(),
    id: z.string().exactOptional(),
    size: z.int().nullable().meta({ description: 'File size in bytes.' }).exactOptional(),
    storage_name: z.string().exactOptional(),
  })
  .meta({ description: 'Map File' })

export type Map = z.infer<typeof MapSchema>

export const MapEntrySchema = z
  .object({
    id: z.string().meta({ readOnly: true }).exactOptional(),
    key: z.string().exactOptional(),
    value: z.string().exactOptional(),
  })
  .meta({ description: 'One Map Entry' })

export type MapEntry = z.infer<typeof MapEntrySchema>

export const MapEntriesSchema = z
  .array(MapEntrySchema)
  .meta({ description: 'Entries of one runtime map' })

export type MapEntries = z.infer<typeof MapEntriesSchema>

export const MapsSchema = z.array(MapSchema).meta({ description: 'Array of runtime map files' })

export type Maps = z.infer<typeof MapsSchema>

export const NameserverSchema = z
  .object({
    address: z.string().regex(/^[^\s]+$/),
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    name: z.string().regex(/^[A-Za-z0-9-_.:${}"]+$/),
    port: z.int().min(1).max(65535).nullable().exactOptional(),
  })
  .meta({
    description: 'Nameserver used in Runtime DNS configuration',
    examples: [{ address: '10.0.0.1', name: 'ns1', port: 53 }],
  })

export type Nameserver = z.infer<typeof NameserverSchema>

export const NameserversSchema = z
  .array(NameserverSchema)
  .meta({ description: 'Nameservers array' })

export type Nameservers = z.infer<typeof NameserversSchema>

export const NativeStatStatsSchema = z
  .object({
    act: z.int().nullable().exactOptional(),
    addr: z.string().exactOptional(),
    agent_code: z.int().nullable().exactOptional(),
    agent_desc: z.string().exactOptional(),
    agent_duration: z.int().nullable().exactOptional(),
    agent_fall: z.int().nullable().exactOptional(),
    agent_health: z.int().nullable().exactOptional(),
    agent_rise: z.int().nullable().exactOptional(),
    agent_status: z
      .enum(['UNK', 'INI', 'SOCKERR', 'L4OK', 'L4TOUT', 'L4CON', 'L7OK', 'L7STS'])
      .exactOptional(),
    algo: z.string().exactOptional(),
    bck: z.int().nullable().exactOptional(),
    bin: z.int().nullable().exactOptional(),
    bout: z.int().nullable().exactOptional(),
    check_code: z.int().nullable().exactOptional(),
    check_desc: z.string().exactOptional(),
    check_duration: z.int().nullable().exactOptional(),
    check_fall: z.int().nullable().exactOptional(),
    check_health: z.int().nullable().exactOptional(),
    check_rise: z.int().nullable().exactOptional(),
    check_status: z
      .enum([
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
      ])
      .exactOptional(),
    chkdown: z.int().nullable().exactOptional(),
    chkfail: z.int().nullable().exactOptional(),
    cli_abrt: z.int().nullable().exactOptional(),
    comp_byp: z.int().nullable().exactOptional(),
    comp_in: z.int().nullable().exactOptional(),
    comp_out: z.int().nullable().exactOptional(),
    comp_rsp: z.int().nullable().exactOptional(),
    conn_rate: z.int().nullable().exactOptional(),
    conn_rate_max: z.int().nullable().exactOptional(),
    conn_tot: z.int().nullable().exactOptional(),
    cookie: z.string().exactOptional(),
    ctime: z.int().nullable().exactOptional(),
    dcon: z.int().nullable().exactOptional(),
    downtime: z.int().nullable().exactOptional(),
    dreq: z.int().nullable().exactOptional(),
    dresp: z.int().nullable().exactOptional(),
    dses: z.int().nullable().exactOptional(),
    econ: z.int().nullable().exactOptional(),
    ereq: z.int().nullable().exactOptional(),
    eresp: z.int().nullable().exactOptional(),
    hanafail: z.string().exactOptional(),
    hrsp_1xx: z.int().nullable().exactOptional(),
    hrsp_2xx: z.int().nullable().exactOptional(),
    hrsp_3xx: z.int().nullable().exactOptional(),
    hrsp_4xx: z.int().nullable().exactOptional(),
    hrsp_5xx: z.int().nullable().exactOptional(),
    hrsp_other: z.int().nullable().exactOptional(),
    iid: z.int().nullable().exactOptional(),
    intercepted: z.int().nullable().exactOptional(),
    last_agt: z.string().nullable().exactOptional(),
    last_chk: z.string().nullable().exactOptional(),
    lastchg: z.int().nullable().exactOptional(),
    lastsess: z.int().nullable().exactOptional(),
    lbtot: z.int().nullable().exactOptional(),
    mode: z.enum(['tcp', 'http', 'health', 'unknown']).exactOptional(),
    pid: z.int().nullable().exactOptional(),
    qcur: z.int().nullable().exactOptional(),
    qlimit: z.int().nullable().exactOptional(),
    qmax: z.int().nullable().exactOptional(),
    qtime: z.int().nullable().exactOptional(),
    rate: z.int().nullable().exactOptional(),
    rate_lim: z.int().nullable().exactOptional(),
    rate_max: z.int().nullable().exactOptional(),
    req_rate: z.int().nullable().exactOptional(),
    req_rate_max: z.int().nullable().exactOptional(),
    req_tot: z.int().nullable().exactOptional(),
    rtime: z.int().nullable().exactOptional(),
    scur: z.int().nullable().exactOptional(),
    sid: z.int().nullable().exactOptional(),
    slim: z.int().nullable().exactOptional(),
    smax: z.int().nullable().exactOptional(),
    srv_abrt: z.int().nullable().exactOptional(),
    status: z.enum(['UP', 'DOWN', 'NOLB', 'MAINT', 'no check']).exactOptional(),
    stot: z.int().nullable().exactOptional(),
    throttle: z.int().nullable().exactOptional(),
    tracked: z.string().exactOptional(),
    ttime: z.int().nullable().exactOptional(),
    weight: z.int().nullable().exactOptional(),
    wredis: z.int().nullable().exactOptional(),
    wretr: z.int().nullable().exactOptional(),
  })
  .meta({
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
  })

export type NativeStatStats = z.infer<typeof NativeStatStatsSchema>

export const NativeStatSchema = z
  .object({
    backend_name: z.string().exactOptional(),
    name: z.string().exactOptional(),
    stats: NativeStatStatsSchema.exactOptional(),
    type: z.enum(['backend', 'server', 'frontend']).exactOptional(),
  })
  .meta({ description: 'Current stats for one object.' })

export type NativeStat = z.infer<typeof NativeStatSchema>

export const NativeStatsSchema = z
  .object({
    error: z.string().exactOptional(),
    runtimeAPI: z.string().exactOptional(),
    stats: z.array(NativeStatSchema).exactOptional(),
  })
  .meta({ description: 'HAProxy stats array' })

export type NativeStats = z.infer<typeof NativeStatsSchema>

export const PeerEntrySchema = z
  .object({
    address: z.string().regex(/^[^\s]+$/),
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    name: z.string().regex(/^[A-Za-z0-9-_.:${}"]+$/),
    port: z.int().min(1).max(65535).nullable(),
    shard: z.int().exactOptional(),
  })
  .meta({ description: 'Peer Entry from peers table' })

export type PeerEntry = z.infer<typeof PeerEntrySchema>

export const PeerEntriesSchema = z
  .array(PeerEntrySchema)
  .meta({ description: 'HAProxy peer entries array' })

export type PeerEntries = z.infer<typeof PeerEntriesSchema>

export const PeerSectionBaseSchema = z
  .strictObject({
    default_bind: DefaultBindSchema.exactOptional(),
    default_server: DefaultServerSchema.exactOptional(),
    disabled: z.boolean().exactOptional(),
    enabled: z.boolean().exactOptional(),
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    name: z.string().regex(/^[A-Za-z0-9-_.:]+$/),
    shards: z
      .int()
      .meta({
        description:
          'In some configurations, one would like to distribute the stick-table contents\nto some peers in place of sending all the stick-table contents to each peer\ndeclared in the "peers" section. In such cases, "shards" specifies the\nnumber of peer involved in this stick-table contents distribution.',
      })
      .exactOptional(),
  })
  .meta({ description: 'HAProxy peer_section configuration' })

export type PeerSectionBase = z.infer<typeof PeerSectionBaseSchema>

export const TableSchema = z.object({
  expire: z
    .string()
    .regex(/^\d+(ms|s|m|h|d)?$/)
    .nullable()
    .exactOptional(),
  metadata: z.record(z.string(), z.object({})).exactOptional(),
  name: z.string(),
  no_purge: z.boolean().exactOptional(),
  recv_only: z.boolean().exactOptional(),
  size: z
    .string()
    .regex(/^\d+(k|K|m|M|g|G)?$/)
    .exactOptional(),
  store: z.string().exactOptional(),
  type: z.enum(['ip', 'integer', 'string', 'binary']).exactOptional(),
  type_len: z.int().nullable().exactOptional(),
  write_to: z.string().nullable().exactOptional(),
})

export type Table = z.infer<typeof TableSchema>

export const PeerSectionSchema = z
  .intersection(
    PeerSectionBaseSchema,
    z.object({
      binds: z.record(z.string(), BindSchema).exactOptional(),
      log_target_list: LogTargetsSchema.exactOptional(),
      peer_entries: z.record(z.string(), PeerEntrySchema).exactOptional(),
      servers: z.record(z.string(), ServerSchema).exactOptional(),
      tables: z.record(z.string(), TableSchema).exactOptional(),
    }),
  )
  .meta({ description: 'Peer Section with all its children resources' })

export type PeerSection = z.infer<typeof PeerSectionSchema>

export const PeerSectionsSchema = z
  .array(PeerSectionSchema)
  .meta({ description: 'HAProxy peer_section array' })

export type PeerSections = z.infer<typeof PeerSectionsSchema>

export const ProcessInfoItemSchema = z.object({
  active_peers: z.int().nullable().exactOptional(),
  busy_polling: z.int().nullable().exactOptional(),
  bytes_out_rate: z.int().nullable().exactOptional(),
  compress_bps_in: z.int().nullable().exactOptional(),
  compress_bps_out: z.int().nullable().exactOptional(),
  compress_bps_rate_lim: z.int().nullable().exactOptional(),
  conn_rate: z.int().nullable().exactOptional(),
  conn_rate_limit: z.int().nullable().exactOptional(),
  connected_peers: z.int().nullable().exactOptional(),
  cum_conns: z.int().nullable().exactOptional(),
  cum_req: z.int().nullable().exactOptional(),
  cum_ssl_conns: z.int().nullable().exactOptional(),
  curr_conns: z.int().nullable().exactOptional(),
  curr_ssl_conns: z.int().nullable().exactOptional(),
  dropped_logs: z.int().nullable().exactOptional(),
  failed_resolutions: z.int().nullable().exactOptional(),
  hard_max_conn: z.int().nullable().exactOptional(),
  idle_pct: z.int().nullable().exactOptional(),
  jobs: z.int().nullable().exactOptional(),
  listeners: z.int().nullable().exactOptional(),
  max_conn: z.int().nullable().exactOptional(),
  max_conn_rate: z.int().nullable().exactOptional(),
  max_pipes: z.int().nullable().exactOptional(),
  max_sess_rate: z.int().nullable().exactOptional(),
  max_sock: z.int().nullable().exactOptional(),
  max_ssl_conns: z.int().nullable().exactOptional(),
  max_ssl_rate: z.int().nullable().exactOptional(),
  max_zlib_mem_usage: z.int().nullable().exactOptional(),
  mem_max_mb: z.int().nullable().exactOptional(),
  nbthread: z.int().nullable().meta({ description: 'Number of threads' }).exactOptional(),
  node: z.string().exactOptional(),
  pid: z
    .int()
    .nullable()
    .meta({ description: 'Process id of the replying worker process' })
    .exactOptional(),
  pipes_free: z.int().nullable().exactOptional(),
  pipes_used: z.int().nullable().exactOptional(),
  pool_alloc_mb: z.int().nullable().exactOptional(),
  pool_failed: z.int().nullable().exactOptional(),
  pool_used_mb: z.int().nullable().exactOptional(),
  process_num: z.int().nullable().meta({ description: 'Process number' }).exactOptional(),
  processes: z
    .int()
    .nullable()
    .meta({ description: 'Number of spawned processes' })
    .exactOptional(),
  release_date: z.iso.date().meta({ description: 'HAProxy version release date' }).exactOptional(),
  run_queue: z.int().nullable().exactOptional(),
  sess_rate: z.int().nullable().exactOptional(),
  sess_rate_limit: z.int().nullable().exactOptional(),
  ssl_backend_key_rate: z.int().nullable().exactOptional(),
  ssl_backend_max_key_rate: z.int().nullable().exactOptional(),
  ssl_cache_lookups: z.int().nullable().exactOptional(),
  ssl_cache_misses: z.int().nullable().exactOptional(),
  ssl_frontend_key_rate: z.int().nullable().exactOptional(),
  ssl_frontend_max_key_rate: z.int().nullable().exactOptional(),
  ssl_frontend_session_reuse: z.int().nullable().exactOptional(),
  ssl_rate: z.int().nullable().exactOptional(),
  ssl_rate_limit: z.int().nullable().exactOptional(),
  stopping: z.int().nullable().exactOptional(),
  tasks: z.int().nullable().exactOptional(),
  total_bytes_out: z.int().nullable().exactOptional(),
  ulimit_n: z.int().nullable().exactOptional(),
  unstoppable: z.int().nullable().exactOptional(),
  uptime: z.int().nullable().meta({ description: 'HAProxy uptime in s' }).exactOptional(),
  version: z.string().meta({ description: 'HAProxy version string' }).exactOptional(),
  zlib_mem_usage: z.int().nullable().exactOptional(),
})

export type ProcessInfoItem = z.infer<typeof ProcessInfoItemSchema>

export const ProcessInfoSchema = z
  .object({
    error: z.string().exactOptional(),
    info: ProcessInfoItemSchema.exactOptional(),
    runtimeAPI: z.string().exactOptional(),
  })
  .meta({ description: 'General HAProxy process information' })

export type ProcessInfo = z.infer<typeof ProcessInfoSchema>

export const ProfilingSchema = z
  .object({
    memory: z
      .enum(['on', 'off'])
      .meta({
        description:
          'Memory usage profiling mode ("set profiling memory {on|off}"). Reported as "off" when HAProxy was built without USE_MEMORY_PROFILING.',
      })
      .exactOptional(),
    tasks: z
      .enum(['on', 'off', 'auto'])
      .meta({ description: 'Per-task CPU profiling mode ("set profiling tasks {on|auto|off}").' })
      .exactOptional(),
    tasks_active: z
      .boolean()
      .meta({
        description:
          'Whether per-task CPU profiling is currently collecting data. True for "on", and for "auto" once HAProxy has automatically enabled it.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'HAProxy runtime profiling state, as reported by "show profiling status".' })

export type Profiling = z.infer<typeof ProfilingSchema>

export const ReloadSchema = z
  .object({
    id: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}-\d+$/)
      .exactOptional(),
    reload_timestamp: z.int().exactOptional(),
    response: z.string().exactOptional(),
    status: z.enum(['failed', 'in_progress', 'succeeded']).exactOptional(),
  })
  .meta({
    description: 'HAProxy reload',
    examples: [{ id: '2019-01-03-44', status: 'in_progress' }],
  })

export type Reload = z.infer<typeof ReloadSchema>

export const ReloadsSchema = z.array(ReloadSchema).meta({ description: 'HAProxy reloads array' })

export type Reloads = z.infer<typeof ReloadsSchema>

export const ResolverBaseSchema = z
  .object({
    accepted_payload_size: z.int().min(512).max(8192).exactOptional(),
    hold_nx: z.int().min(0).nullable().exactOptional(),
    hold_obsolete: z.int().min(0).nullable().exactOptional(),
    hold_other: z.int().min(0).nullable().exactOptional(),
    hold_refused: z.int().min(0).nullable().exactOptional(),
    hold_timeout: z.int().min(0).nullable().exactOptional(),
    hold_valid: z.int().min(0).nullable().exactOptional(),
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    name: z.string().regex(/^[A-Za-z0-9-_.:]+$/),
    'parse-resolv-conf': z.boolean().exactOptional(),
    resolve_retries: z.int().min(1).exactOptional(),
    timeout_resolve: z.int().min(0).exactOptional(),
    timeout_retry: z.int().min(0).exactOptional(),
  })
  .meta({ description: 'Runtime DNS configuration' })

export type ResolverBase = z.infer<typeof ResolverBaseSchema>

export const ResolverSchema = z
  .intersection(
    ResolverBaseSchema,
    z.object({ nameservers: z.record(z.string(), NameserverSchema).exactOptional() }),
  )
  .meta({ description: 'Resolver with all its children resources' })

export type Resolver = z.infer<typeof ResolverSchema>

export const ResolversSchema = z
  .array(ResolverSchema)
  .meta({ description: 'HAProxy resolvers array' })

export type Resolvers = z.infer<typeof ResolversSchema>

export const RingBaseSchema = z
  .strictObject({
    backing_file: z
      .string()
      .meta({ description: 'Optional file used to persist the ring buffer' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description is an optional description string of the ring' })
      .exactOptional(),
    format: z
      .enum(['iso', 'local', 'raw', 'rfc3164', 'rfc5424', 'short', 'priority', 'timed'])
      .meta({ description: 'Format used to store events into the ring buffer' })
      .exactOptional(),
    maxlen: z
      .int()
      .nullable()
      .meta({ description: 'The maximum length of an event message stored into the ring' })
      .exactOptional(),
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    name: z.string().regex(/^[A-Za-z0-9-_.:]+$/),
    size: z
      .int()
      .min(0)
      .nullable()
      .meta({ description: 'Optional size in bytes for the ring-buffer' })
      .exactOptional(),
    timeout_connect: z.int().min(0).nullable().exactOptional(),
    timeout_server: z.int().min(0).nullable().exactOptional(),
  })
  .meta({ description: 'HAProxy ring configuration' })

export type RingBase = z.infer<typeof RingBaseSchema>

export const RingSchema = z
  .intersection(
    RingBaseSchema,
    z.object({ servers: z.record(z.string(), ServerSchema).exactOptional() }),
  )
  .meta({ description: 'Ring with all its children resources' })

export type Ring = z.infer<typeof RingSchema>

export const RingsSchema = z.array(RingSchema).meta({ description: 'HAProxy rings array' })

export type Rings = z.infer<typeof RingsSchema>

export const RuntimeAddServerSchema = z
  .object({
    address: z
      .string()
      .regex(/^[^\s]+$/)
      .meta({ readOnly: true })
      .exactOptional(),
    'agent-addr': z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    'agent-check': z.enum(['enabled', 'disabled']).exactOptional(),
    'agent-inter': z.int().min(0).nullable().exactOptional(),
    'agent-port': z.int().min(1).max(65535).nullable().exactOptional(),
    'agent-send': z.string().exactOptional(),
    allow_0rtt: z.boolean().exactOptional(),
    alpn: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    backup: z.enum(['enabled', 'disabled']).exactOptional(),
    check: z.enum(['enabled', 'disabled']).exactOptional(),
    'check-send-proxy': z.enum(['enabled', 'disabled']).exactOptional(),
    'check-sni': z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    'check-ssl': z.enum(['enabled', 'disabled']).exactOptional(),
    check_alpn: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    check_proto: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    check_via_socks4: z.enum(['enabled', 'disabled']).exactOptional(),
    ciphers: z.string().exactOptional(),
    ciphersuites: z.string().exactOptional(),
    crl_file: z.string().exactOptional(),
    downinter: z.int().min(0).nullable().exactOptional(),
    error_limit: z.int().nullable().exactOptional(),
    fall: z.int().nullable().exactOptional(),
    fastinter: z.int().min(0).nullable().exactOptional(),
    force_sslv3: z.enum(['enabled', 'disabled']).exactOptional(),
    force_tlsv10: z.enum(['enabled', 'disabled']).exactOptional(),
    force_tlsv11: z.enum(['enabled', 'disabled']).exactOptional(),
    force_tlsv12: z.enum(['enabled', 'disabled']).exactOptional(),
    force_tlsv13: z.enum(['enabled', 'disabled']).exactOptional(),
    health_check_address: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    health_check_port: z.int().min(1).max(65535).nullable().exactOptional(),
    id: z.string().meta({ readOnly: true }).exactOptional(),
    inter: z.int().min(0).nullable().exactOptional(),
    maintenance: z.enum(['enabled', 'disabled']).exactOptional(),
    maxconn: z.int().nullable().exactOptional(),
    maxqueue: z.int().nullable().exactOptional(),
    minconn: z.int().nullable().exactOptional(),
    name: z.string().meta({ readOnly: true }).exactOptional(),
    no_sslv3: z.enum(['enabled', 'disabled']).exactOptional(),
    no_tlsv10: z.enum(['enabled', 'disabled']).exactOptional(),
    no_tlsv11: z.enum(['enabled', 'disabled']).exactOptional(),
    no_tlsv12: z.enum(['enabled', 'disabled']).exactOptional(),
    no_tlsv13: z.enum(['enabled', 'disabled']).exactOptional(),
    npn: z.string().exactOptional(),
    observe: z.enum(['layer4', 'layer7']).exactOptional(),
    'on-error': z.enum(['fastinter', 'fail-check', 'sudden-death', 'mark-down']).exactOptional(),
    'on-marked-down': z.literal('shutdown-sessions').exactOptional(),
    'on-marked-up': z.literal('shutdown-backup-sessions').exactOptional(),
    pool_low_conn: z.int().nullable().exactOptional(),
    pool_max_conn: z.int().nullable().exactOptional(),
    pool_purge_delay: z.int().min(0).nullable().exactOptional(),
    port: z.int().min(1).max(65535).nullable().meta({ readOnly: true }).exactOptional(),
    proto: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    'proxy-v2-options': z
      .array(
        z.enum([
          'authority',
          'cert-cn',
          'cert-key',
          'cert-sig',
          'crc32c',
          'ssl',
          'ssl-cipher',
          'unique-id',
        ]),
      )
      .exactOptional(),
    rise: z.int().nullable().exactOptional(),
    'send-proxy': z.enum(['enabled', 'disabled']).exactOptional(),
    'send-proxy-v2': z.enum(['enabled', 'disabled']).exactOptional(),
    send_proxy_v2_ssl: z.enum(['enabled', 'disabled']).exactOptional(),
    send_proxy_v2_ssl_cn: z.enum(['enabled', 'disabled']).exactOptional(),
    slowstart: z.int().min(0).nullable().exactOptional(),
    sni: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    source: z.string().exactOptional(),
    ssl: z.enum(['enabled', 'disabled']).exactOptional(),
    ssl_cafile: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    ssl_certificate: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    ssl_max_ver: z.enum(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3']).exactOptional(),
    ssl_min_ver: z.enum(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3']).exactOptional(),
    ssl_reuse: z.enum(['enabled', 'disabled']).exactOptional(),
    tfo: z.enum(['enabled', 'disabled']).exactOptional(),
    tls_tickets: z.enum(['enabled', 'disabled']).exactOptional(),
    track: z.string().exactOptional(),
    verify: z.enum(['none', 'required']).exactOptional(),
    verifyhost: z.string().exactOptional(),
    weight: z.int().nullable().exactOptional(),
    ws: z.enum(['auto', 'h1', 'h2']).exactOptional(),
  })
  .meta({ description: "Settable properties when adding a new server using HAProxy's runtime." })

export type RuntimeAddServer = z.infer<typeof RuntimeAddServerSchema>

export const RuntimeServerSchema = z
  .object({
    address: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    admin_state: z.enum(['ready', 'maint', 'drain']).exactOptional(),
    agent_addr: z.string().meta({ readOnly: true }).exactOptional(),
    agent_port: z.int().min(0).max(65535).nullable().meta({ readOnly: true }).exactOptional(),
    agent_state: z.int().nullable().meta({ readOnly: true }).exactOptional(),
    backend_forced_id: z.int().nullable().meta({ readOnly: true }).exactOptional(),
    backend_id: z.int().nullable().meta({ readOnly: true }).exactOptional(),
    backend_name: z.string().meta({ readOnly: true }).exactOptional(),
    check_addr: z.string().meta({ readOnly: true }).exactOptional(),
    check_health: z.int().nullable().meta({ readOnly: true }).exactOptional(),
    check_port: z.int().min(0).max(65535).nullable().meta({ readOnly: true }).exactOptional(),
    check_result: z.int().nullable().meta({ readOnly: true }).exactOptional(),
    check_state: z.int().nullable().meta({ readOnly: true }).exactOptional(),
    check_status: z.int().nullable().meta({ readOnly: true }).exactOptional(),
    forced_id: z.int().nullable().meta({ readOnly: true }).exactOptional(),
    fqdn: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.string().meta({ readOnly: true }).exactOptional(),
    iweight: z.int().nullable().meta({ readOnly: true }).exactOptional(),
    last_time_change: z.int().nullable().meta({ readOnly: true }).exactOptional(),
    name: z.string().meta({ readOnly: true }).exactOptional(),
    operational_state: z.enum(['up', 'down', 'stopping']).exactOptional(),
    port: z.int().min(1).max(65535).nullable().exactOptional(),
    srvrecord: z.string().meta({ readOnly: true }).exactOptional(),
    use_ssl: z.boolean().meta({ readOnly: true }).exactOptional(),
    uweight: z.int().nullable().meta({ readOnly: true }).exactOptional(),
    weight: z.int().nullable().exactOptional(),
  })
  .meta({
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
  })

export type RuntimeServer = z.infer<typeof RuntimeServerSchema>

export const RuntimeServersSchema = z
  .array(RuntimeServerSchema)
  .meta({ description: 'HAProxy runtime servers array' })

export type RuntimeServers = z.infer<typeof RuntimeServersSchema>

export const ServerTemplatesSchema = z
  .array(ServerTemplateSchema)
  .meta({ description: 'HAProxy backend server templates array' })

export type ServerTemplates = z.infer<typeof ServerTemplatesSchema>

export const ServersSchema = z
  .array(ServerSchema)
  .meta({ description: 'HAProxy backend servers array' })

export type Servers = z.infer<typeof ServersSchema>

export const SiteSchema = z
  .strictObject({
    farms: z
      .array(
        z.object({
          balance: BalanceSchema.exactOptional(),
          cond: z.enum(['if', 'unless']).exactOptional(),
          cond_test: z.string().exactOptional(),
          forwardfor: ForwardforSchema.exactOptional(),
          mode: z.enum(['http', 'tcp']).exactOptional(),
          name: z.string().regex(/^[A-Za-z0-9-_.:]+$/),
          servers: z.array(ServerSchema).exactOptional(),
          use_as: z.enum(['default', 'conditional']),
        }),
      )
      .exactOptional(),
    name: z.string().regex(/^[A-Za-z0-9-_.:]+$/),
    service: z
      .object({
        http_connection_mode: z
          .enum([
            'http-tunnel',
            'httpclose',
            'forced-close',
            'http-server-close',
            'http-keep-alive',
          ])
          .exactOptional(),
        listeners: z.array(BindSchema).exactOptional(),
        maxconn: z.int().nullable().exactOptional(),
        mode: z.enum(['http', 'tcp']).exactOptional(),
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type Site = z.infer<typeof SiteSchema>

export const SitesSchema = z
  .array(SiteSchema)
  .meta({
    description:
      'Sites array. Sites are considered as one service and all farms connected to that service.\nFarms are connected to service using use-backend and default_backend directives. Sites let you\nconfigure simple HAProxy configurations, for more advanced options use /haproxy/configuration\nendpoints.\n',
  })

export type Sites = z.infer<typeof SitesSchema>

export const SpoeAgentSchema = z
  .object({
    async: z.enum(['enabled', 'disabled']).exactOptional(),
    'continue-on-error': z.literal('enabled').exactOptional(),
    'dontlog-normal': z.enum(['enabled', 'disabled']).exactOptional(),
    'engine-name': z.string().exactOptional(),
    'force-set-var': z.literal('enabled').exactOptional(),
    groups: z.string().exactOptional(),
    hello_timeout: z.int().exactOptional(),
    idle_timeout: z.int().exactOptional(),
    log: LogTargetsSchema.exactOptional(),
    'max-frame-size': z.int().exactOptional(),
    'max-waiting-frames': z.int().exactOptional(),
    maxconnrate: z.int().exactOptional(),
    maxerrrate: z.int().exactOptional(),
    messages: z.string().exactOptional(),
    name: z.string(),
    'option_set-on-error': z
      .string()
      .regex(/^[A-Za-z0-9-_.]+$/)
      .exactOptional(),
    'option_set-process-time': z
      .string()
      .regex(/^[A-Za-z0-9-_.]+$/)
      .exactOptional(),
    'option_set-total-time': z
      .string()
      .regex(/^[A-Za-z0-9-_.]+$/)
      .exactOptional(),
    'option_var-prefix': z
      .string()
      .regex(/^[A-Za-z0-9-_.]+$/)
      .exactOptional(),
    pipelining: z.enum(['enabled', 'disabled']).exactOptional(),
    processing_timeout: z.int().exactOptional(),
    'register-var-names': z.string().exactOptional(),
    'send-frag-payload': z.enum(['enabled', 'disabled']).exactOptional(),
    'use-backend': z.string().exactOptional(),
  })
  .meta({ description: 'SPOE agent configuration' })

export type SpoeAgent = z.infer<typeof SpoeAgentSchema>

export const SpoeAgentsSchema = z
  .array(SpoeAgentSchema)
  .meta({ description: 'SPOE Agents of one scope in SPOE file' })

export type SpoeAgents = z.infer<typeof SpoeAgentsSchema>

export const SpoeFilesSchema = z.array(z.string()).meta({ description: 'SPOE files' })

export type SpoeFiles = z.infer<typeof SpoeFilesSchema>

export const SpoeGroupSchema = z
  .object({ messages: z.string().exactOptional(), name: z.string() })
  .meta({ description: 'SPOE group section configuration' })

export type SpoeGroup = z.infer<typeof SpoeGroupSchema>

export const SpoeGroupsSchema = z
  .array(SpoeGroupSchema)
  .meta({ description: 'SPOE Groups of one scope in SPOE file' })

export type SpoeGroups = z.infer<typeof SpoeGroupsSchema>

export const SpoeMessageSchema = z
  .object({
    acl: AclsSchema.exactOptional(),
    args: z.string().exactOptional(),
    event: z
      .object({
        cond: z.enum(['if', 'unless']).exactOptional(),
        cond_test: z.string().exactOptional(),
        name: z.enum([
          'on-backend-http-request',
          'on-backend-tcp-request',
          'on-client-session',
          'on-frontend-http-request',
          'on-frontend-tcp-request',
          'on-http-response',
          'on-server-session',
          'on-tcp-response',
        ]),
      })
      .exactOptional(),
    name: z.string(),
  })
  .meta({ description: 'SPOE message section configuration' })

export type SpoeMessage = z.infer<typeof SpoeMessageSchema>

export const SpoeMessagesSchema = z
  .array(SpoeMessageSchema)
  .meta({ description: 'SPOE Messages of one scope in SPOE file' })

export type SpoeMessages = z.infer<typeof SpoeMessagesSchema>

export const SpoeScopeSchema = z.string().meta({ description: 'SPOE scope name' })

export type SpoeScope = z.infer<typeof SpoeScopeSchema>

export const SpoeScopesSchema = z.array(SpoeScopeSchema).meta({ description: 'All SPOE Scopes' })

export type SpoeScopes = z.infer<typeof SpoeScopesSchema>

export const SpoeTransactionSchema = z
  .object({
    _version: z.int().exactOptional(),
    id: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    status: z.enum(['failed', 'in_progress', 'success']).exactOptional(),
  })
  .meta({
    description: 'SPOE configuration transaction',
    examples: [{ _version: 2, id: '273e3385-2d0c-4fb1-aa27-93cbb31ff203', status: 'in_progress' }],
  })

export type SpoeTransaction = z.infer<typeof SpoeTransactionSchema>

export const SpoeTransactionsSchema = z
  .array(SpoeTransactionSchema)
  .meta({ description: 'SPOE Configuration transactions array' })

export type SpoeTransactions = z.infer<typeof SpoeTransactionsSchema>

export const SslCaFileSchema = z
  .object({
    count: z.string().exactOptional(),
    file: z.string().exactOptional(),
    storage_name: z.string().exactOptional(),
  })
  .meta({ description: 'A file containing one or more SSL/TLS certificates and keys' })

export type SslCaFile = z.infer<typeof SslCaFileSchema>

export const SslCaFilesSchema = z
  .array(SslCaFileSchema)
  .meta({ description: 'Array of SSL CA files' })

export type SslCaFiles = z.infer<typeof SslCaFilesSchema>

export const SslCertificateSchema = z
  .object({
    algorithm: z.string().meta({ readOnly: true }).exactOptional(),
    authority_key_id: z.string().meta({ readOnly: true }).exactOptional(),
    chain_issuer: z.string().meta({ readOnly: true }).exactOptional(),
    chain_subject: z.string().meta({ readOnly: true }).exactOptional(),
    description: z.string().meta({ readOnly: true }).exactOptional(),
    domains: z.string().meta({ readOnly: true }).exactOptional(),
    file: z.string().meta({ readOnly: true }).exactOptional(),
    ip_addresses: z.string().meta({ readOnly: true }).exactOptional(),
    issuers: z.string().meta({ readOnly: true }).exactOptional(),
    not_after: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
    not_before: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ readOnly: true })
      .exactOptional(),
    serial: z.string().exactOptional(),
    sha1_finger_print: z.string().meta({ readOnly: true }).exactOptional(),
    sha256_finger_print: z.string().meta({ readOnly: true }).exactOptional(),
    size: z
      .int()
      .nullable()
      .meta({ description: 'File size in bytes.', readOnly: true })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'Only set when using the runtime API.', readOnly: true })
      .exactOptional(),
    storage_name: z.string().meta({ readOnly: true }).exactOptional(),
    subject: z.string().meta({ readOnly: true }).exactOptional(),
    subject_alternative_names: z.string().meta({ readOnly: true }).exactOptional(),
    subject_key_id: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'A file containing one or more SSL/TLS certificates and keys' })

export type SslCertificate = z.infer<typeof SslCertificateSchema>

export const SslCertificateIdSchema = z
  .object({
    certificate_id: z
      .object({
        hash_algorithm: z.string().exactOptional(),
        issuer_key_hash: z.string().exactOptional(),
        issuer_name_hash: z.string().exactOptional(),
        serial_number: z.string().exactOptional(),
      })
      .exactOptional(),
    certificate_id_key: z.string().exactOptional(),
    certificate_path: z.string().exactOptional(),
  })
  .meta({ description: 'SSL Certificate ID' })

export type SslCertificateId = z.infer<typeof SslCertificateIdSchema>

export const SslCertificatesSchema = z
  .array(SslCertificateSchema)
  .meta({ description: 'Array of ssl certificate files' })

export type SslCertificates = z.infer<typeof SslCertificatesSchema>

export const SslCrlSchema = z
  .object({
    description: z.string().exactOptional(),
    file: z.string().exactOptional(),
    storage_name: z.string().exactOptional(),
  })
  .meta({ description: 'A file containing one or more SSL/TLS CRLs' })

export type SslCrl = z.infer<typeof SslCrlSchema>

export const SslCrlEntrySchema = z
  .object({
    issuer: z.string().exactOptional(),
    last_update: z.iso.date().exactOptional(),
    next_update: z.iso.date().exactOptional(),
    revoked_certificates: z
      .array(
        z.object({
          revocation_date: z.iso.date().exactOptional(),
          serial_number: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    signature_algorithm: z.string().exactOptional(),
    status: z.string().exactOptional(),
    storage_name: z.string().exactOptional(),
    version: z.string().exactOptional(),
  })
  .meta({ description: 'A certificate revocation list entry.' })

export type SslCrlEntry = z.infer<typeof SslCrlEntrySchema>

export const SslCrlEntriesSchema = z.array(SslCrlEntrySchema)

export type SslCrlEntries = z.infer<typeof SslCrlEntriesSchema>

export const SslCrlsSchema = z.array(SslCrlSchema).meta({ description: 'Array of ssl crl files' })

export type SslCrls = z.infer<typeof SslCrlsSchema>

export const SslCrtListSchema = z
  .object({ file: z.string().exactOptional() })
  .meta({ description: 'SSL Crt List file' })

export type SslCrtList = z.infer<typeof SslCrtListSchema>

export const SslCrtListEntrySchema = z
  .object({
    file: z.string().exactOptional(),
    line_number: z.int().min(0).exactOptional(),
    sni_filter: z.array(z.string()).exactOptional(),
    ssl_bind_config: z.string().exactOptional(),
  })
  .meta({ description: 'SSL Crt List Entry' })

export type SslCrtListEntry = z.infer<typeof SslCrtListEntrySchema>

export const SslCrtListEntriesSchema = z
  .array(SslCrtListEntrySchema)
  .meta({ description: 'Array of SSL Crt List Entry' })

export type SslCrtListEntries = z.infer<typeof SslCrtListEntriesSchema>

export const SslCrtListFileSchema = z
  .object({
    description: z.string().exactOptional(),
    file: z.string().exactOptional(),
    size: z.int().nullable().meta({ description: 'File size in bytes.' }).exactOptional(),
    storage_name: z.string().exactOptional(),
  })
  .meta({ description: 'A file referencing one or more certificates with their configuration.' })

export type SslCrtListFile = z.infer<typeof SslCrtListFileSchema>

export const SslCrtListFilesSchema = z
  .array(SslCrtListFileSchema)
  .meta({ description: 'List of SSL certificate list files (crt-list)' })

export type SslCrtListFiles = z.infer<typeof SslCrtListFilesSchema>

export const SslCrtListsSchema = z
  .array(SslCrtListSchema)
  .meta({ description: 'Array of SSL Crt List' })

export type SslCrtLists = z.infer<typeof SslCrtListsSchema>

export const SslOcspResponseSchema = z
  .object({
    base64_response: z.string().exactOptional(),
    ocsp_response_status: z.string().exactOptional(),
    produced_at: z.iso.date().exactOptional(),
    responder_id: z.array(z.string()).exactOptional(),
    response_type: z.string().exactOptional(),
    responses: z
      .object({
        cert_status: z.string().exactOptional(),
        certificate_id: z.unknown().exactOptional(),
        next_update: z.iso.date().exactOptional(),
        revocation_reason: z.string().exactOptional(),
        this_update: z.iso.date().exactOptional(),
      })
      .exactOptional(),
    version: z.string().exactOptional(),
  })
  .meta({ description: 'SSL OCSP Response' })

export type SslOcspResponse = z.infer<typeof SslOcspResponseSchema>

export const SslOcspUpdateSchema = z
  .object({
    cert_id: z.string().exactOptional(),
    failures: z.int().exactOptional(),
    last_update: z.string().exactOptional(),
    last_update_status: z.int().exactOptional(),
    last_update_status_str: z.string().exactOptional(),
    next_update: z.string().exactOptional(),
    path: z.string().exactOptional(),
    successes: z.int().exactOptional(),
  })
  .meta({ description: 'SSL OCSP Update' })

export type SslOcspUpdate = z.infer<typeof SslOcspUpdateSchema>

export const SslProvidersSchema = z
  .object({ providers: z.array(z.string()).exactOptional() })
  .meta({ description: 'SSL Providers' })

export type SslProviders = z.infer<typeof SslProvidersSchema>

export const StickTableSchema = z
  .object({
    fields: z
      .array(
        z.object({
          field: z
            .enum([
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
            ])
            .exactOptional(),
          idx: z.int().exactOptional(),
          period: z.int().exactOptional(),
          type: z.enum(['rate', 'counter']).exactOptional(),
        }),
      )
      .exactOptional(),
    name: z.string().exactOptional(),
    size: z.int().nullable().exactOptional(),
    type: z.enum(['ip', 'ipv6', 'integer', 'string', 'binary']).exactOptional(),
    used: z.int().nullable().exactOptional(),
  })
  .meta({ description: 'Stick Table Information' })

export type StickTable = z.infer<typeof StickTableSchema>

export const StickTableEntrySchema = z
  .object({
    bytes_in_cnt: z.int().nullable().exactOptional(),
    bytes_in_rate: z.int().nullable().exactOptional(),
    bytes_out_cnt: z.int().nullable().exactOptional(),
    bytes_out_rate: z.int().nullable().exactOptional(),
    conn_cnt: z.int().nullable().exactOptional(),
    conn_cur: z.int().nullable().exactOptional(),
    conn_rate: z.int().nullable().exactOptional(),
    exp: z.int().nullable().exactOptional(),
    glitch_cnt: z.int().nullable().exactOptional(),
    glitch_rate: z.int().nullable().exactOptional(),
    gpc: z
      .object({ idx: z.int().exactOptional(), value: z.int().nullable().exactOptional() })
      .exactOptional(),
    gpc_rate: z
      .object({ idx: z.int().exactOptional(), value: z.int().nullable().exactOptional() })
      .exactOptional(),
    gpc0: z.int().nullable().exactOptional(),
    gpc0_rate: z.int().nullable().exactOptional(),
    gpc1: z.int().nullable().exactOptional(),
    gpc1_rate: z.int().nullable().exactOptional(),
    gpt: z
      .object({ idx: z.int().exactOptional(), value: z.int().nullable().exactOptional() })
      .exactOptional(),
    gpt0: z.int().nullable().exactOptional(),
    http_err_cnt: z.int().nullable().exactOptional(),
    http_err_rate: z.int().nullable().exactOptional(),
    http_fail_cnt: z.int().nullable().exactOptional(),
    http_fail_rate: z.int().nullable().exactOptional(),
    http_req_cnt: z.int().nullable().exactOptional(),
    http_req_rate: z.int().nullable().exactOptional(),
    id: z.string().exactOptional(),
    key: z.string().exactOptional(),
    server_id: z.int().nullable().exactOptional(),
    sess_cnt: z.int().nullable().exactOptional(),
    sess_rate: z.int().nullable().exactOptional(),
    use: z.boolean().exactOptional(),
  })
  .meta({ description: 'One entry in stick table' })

export type StickTableEntry = z.infer<typeof StickTableEntrySchema>

export const StickTableEntriesSchema = z
  .array(StickTableEntrySchema)
  .meta({ description: 'Entries of one runtime stick table' })

export type StickTableEntries = z.infer<typeof StickTableEntriesSchema>

export const StickTablesSchema = z
  .array(StickTableSchema)
  .meta({ description: 'Array of runtime stick tables' })

export type StickTables = z.infer<typeof StickTablesSchema>

export const TablesSchema = z.array(TableSchema).meta({ description: 'HAProxy table array' })

export type Tables = z.infer<typeof TablesSchema>

export const TraceEntrySchema = z
  .object({
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    trace: z.string().min(1).meta({ description: 'Trace parameters' }),
  })
  .meta({ description: 'Configure a trace event' })

export type TraceEntry = z.infer<typeof TraceEntrySchema>

export const TraceEntriesSchema = z
  .array(TraceEntrySchema)
  .meta({ description: 'list of entries in a traces section' })

export type TraceEntries = z.infer<typeof TraceEntriesSchema>

export const TracesSchema = z
  .strictObject({
    entries: TraceEntriesSchema.exactOptional(),
    metadata: z.record(z.string(), z.object({})).exactOptional(),
  })
  .meta({ description: 'Trace events configuration' })

export type Traces = z.infer<typeof TracesSchema>

export const TransactionSchema = z
  .object({
    _version: z.int().exactOptional(),
    id: z
      .string()
      .regex(/^[^\s]+$/)
      .exactOptional(),
    status: z.enum(['failed', 'outdated', 'in_progress', 'success']).exactOptional(),
  })
  .meta({
    description: 'HAProxy configuration transaction',
    examples: [{ _version: 2, id: '273e3385-2d0c-4fb1-aa27-93cbb31ff203', status: 'in_progress' }],
  })

export type Transaction = z.infer<typeof TransactionSchema>

export const TransactionsSchema = z
  .array(TransactionSchema)
  .meta({ description: 'Configuration transactions array' })

export type Transactions = z.infer<typeof TransactionsSchema>

export const UserSchema = z
  .object({
    groups: z.string().exactOptional(),
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    password: z.string(),
    secure_password: z.boolean(),
    username: z.string().regex(/^[A-Za-z0-9-_.:${}"]+$/),
  })
  .meta({ description: 'HAProxy userlist user' })

export type User = z.infer<typeof UserSchema>

export const UserlistBaseSchema = z
  .object({
    metadata: z.record(z.string(), z.object({})).exactOptional(),
    name: z.string().regex(/^[A-Za-z0-9-_.:]+$/),
  })
  .meta({ description: 'HAProxy configuration of access control' })

export type UserlistBase = z.infer<typeof UserlistBaseSchema>

export const UserlistSchema = z
  .intersection(
    UserlistBaseSchema,
    z.object({
      groups: z.record(z.string(), GroupSchema).exactOptional(),
      users: z.record(z.string(), UserSchema).exactOptional(),
    }),
  )
  .meta({ description: 'Userlist with all its children resources' })

export type Userlist = z.infer<typeof UserlistSchema>

export const UserlistsSchema = z
  .array(UserlistSchema)
  .meta({ description: 'HAProxy userlists array' })

export type Userlists = z.infer<typeof UserlistsSchema>

export const UsersSchema = z.array(UserSchema).meta({ description: 'HAProxy userlist users array' })

export type Users = z.infer<typeof UsersSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const AlreadyExistsResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'The specified resource already exists',
  headers: {
    'Configuration-Version': { description: 'Configuration file version', schema: z.string() },
  },
}
export const BadRequestResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Bad request',
  headers: {
    'Configuration-Version': { description: 'Configuration file version', schema: z.string() },
  },
}
export const DefaultErrorResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'General Error',
  headers: {
    'Configuration-Version': { description: 'Configuration file version', schema: z.string() },
  },
}
export const NotAcceptableResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'The specified resource cannot be handled',
  headers: {
    'Configuration-Version': { description: 'Configuration file version', schema: z.string() },
  },
}
export const NotFoundResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'The specified resource was not found',
  headers: {
    'Configuration-Version': { description: 'Configuration file version', schema: z.string() },
  },
}
export const TooManyRequestsResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Too many open transactions',
  headers: {
    'Configuration-Version': { description: 'Configuration file version', schema: z.string() },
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
  param: z.object({ id: z.string() }),
  response: AwsRegionSchema,
})

export const putServiceDiscoveryAwsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: AwsRegionSchema,
  response: AwsRegionSchema,
})

export const deleteServiceDiscoveryAwsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getServiceDiscoveryConsulHandler = defineHandler({ response: ConsulsSchema })

export const postServiceDiscoveryConsulHandler = defineHandler({
  json: ConsulSchema,
  response: ConsulSchema,
})

export const getServiceDiscoveryConsulIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ConsulSchema,
})

export const putServiceDiscoveryConsulIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: ConsulSchema,
  response: ConsulSchema,
})

export const deleteServiceDiscoveryConsulIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getServicesHandler = defineHandler({ response: EndpointsSchema })

export const getServicesHaproxyHandler = defineHandler({ response: EndpointsSchema })

export const getServicesHaproxyConfigurationHandler = defineHandler({ response: EndpointsSchema })

export const getServicesHaproxyConfigurationAcmeHandler = defineHandler({
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: AcmeProvidersSchema,
})

export const postServicesHaproxyConfigurationAcmeHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: AcmeProviderSchema,
  response: AcmeProviderSchema,
})

export const getServicesHaproxyConfigurationAcmeNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: AcmeProviderSchema,
})

export const putServicesHaproxyConfigurationAcmeNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: AcmeProviderSchema,
  response: AcmeProviderSchema,
})

export const deleteServicesHaproxyConfigurationAcmeNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
})

export const getServicesHaproxyConfigurationBackendsHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  response: BackendsSchema,
})

export const postServicesHaproxyConfigurationBackendsHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  json: BackendSchema,
  response: BackendSchema,
})

export const getServicesHaproxyConfigurationBackendsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  response: BackendSchema,
})

export const putServicesHaproxyConfigurationBackendsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  json: BackendSchema,
  response: BackendSchema,
})

export const deleteServicesHaproxyConfigurationBackendsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
})

export const getServicesHaproxyConfigurationBackendsParentNameAclsHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    acl_name: z.string().exactOptional(),
    transaction_id: z.string().exactOptional(),
  }),
  response: AclsSchema,
})

export const putServicesHaproxyConfigurationBackendsParentNameAclsHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: AclsSchema,
  response: AclsSchema,
})

export const getServicesHaproxyConfigurationBackendsParentNameAclsIndexHandler = defineHandler({
  param: z.object({
    index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
  }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: AclSchema,
})

export const putServicesHaproxyConfigurationBackendsParentNameAclsIndexHandler = defineHandler({
  param: z.object({
    index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
  }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: AclSchema,
  response: AclSchema,
})

export const postServicesHaproxyConfigurationBackendsParentNameAclsIndexHandler = defineHandler({
  param: z.object({
    index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
  }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: AclSchema,
  response: AclSchema,
})

export const deleteServicesHaproxyConfigurationBackendsParentNameAclsIndexHandler = defineHandler({
  param: z.object({
    index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
  }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
})

export const getServicesHaproxyConfigurationBackendsParentNameFilterConfigsHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: FilterConfigsSchema,
})

export const putServicesHaproxyConfigurationBackendsParentNameFilterConfigsHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: FilterConfigsSchema,
  response: FilterConfigsSchema,
})

export const getServicesHaproxyConfigurationBackendsParentNameFilterConfigsIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: FilterConfigSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameFilterConfigsIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: FilterConfigSchema,
    response: FilterConfigSchema,
  })

export const postServicesHaproxyConfigurationBackendsParentNameFilterConfigsIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: FilterConfigSchema,
    response: FilterConfigSchema,
  })

export const deleteServicesHaproxyConfigurationBackendsParentNameFilterConfigsIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationBackendsParentNameFilterRulesHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: FilterRulesSchema,
})

export const putServicesHaproxyConfigurationBackendsParentNameFilterRulesHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: FilterRulesSchema,
  response: FilterRulesSchema,
})

export const getServicesHaproxyConfigurationBackendsParentNameFilterRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: FilterRuleSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameFilterRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: FilterRuleSchema,
    response: FilterRuleSchema,
  })

export const postServicesHaproxyConfigurationBackendsParentNameFilterRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: FilterRuleSchema,
    response: FilterRuleSchema,
  })

export const deleteServicesHaproxyConfigurationBackendsParentNameFilterRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationBackendsParentNameFilterSequencesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: FilterSequencesSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameFilterSequencesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: FilterSequencesSchema,
    response: FilterSequencesSchema,
  })

export const getServicesHaproxyConfigurationBackendsParentNameFilterSequencesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: FilterSequenceSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameFilterSequencesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: FilterSequenceSchema,
    response: FilterSequenceSchema,
  })

export const postServicesHaproxyConfigurationBackendsParentNameFilterSequencesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: FilterSequenceSchema,
    response: FilterSequenceSchema,
  })

export const deleteServicesHaproxyConfigurationBackendsParentNameFilterSequencesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationBackendsParentNameFiltersHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: FiltersSchema,
})

export const putServicesHaproxyConfigurationBackendsParentNameFiltersHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: FiltersSchema,
  response: FiltersSchema,
})

export const getServicesHaproxyConfigurationBackendsParentNameFiltersIndexHandler = defineHandler({
  param: z.object({
    index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
  }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: FilterSchema,
})

export const putServicesHaproxyConfigurationBackendsParentNameFiltersIndexHandler = defineHandler({
  param: z.object({
    index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
  }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: FilterSchema,
  response: FilterSchema,
})

export const postServicesHaproxyConfigurationBackendsParentNameFiltersIndexHandler = defineHandler({
  param: z.object({
    index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
  }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: FilterSchema,
  response: FilterSchema,
})

export const deleteServicesHaproxyConfigurationBackendsParentNameFiltersIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRulesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: HttpAfterResponseRulesSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRulesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpAfterResponseRulesSchema,
    response: HttpAfterResponseRulesSchema,
  })

export const getServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: HttpAfterResponseRuleSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpAfterResponseRuleSchema,
    response: HttpAfterResponseRuleSchema,
  })

export const postServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpAfterResponseRuleSchema,
    response: HttpAfterResponseRuleSchema,
  })

export const deleteServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationBackendsParentNameHttpChecksHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: HttpChecksSchema,
})

export const putServicesHaproxyConfigurationBackendsParentNameHttpChecksHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: HttpChecksSchema,
  response: HttpChecksSchema,
})

export const getServicesHaproxyConfigurationBackendsParentNameHttpChecksIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: HttpCheckSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameHttpChecksIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpCheckSchema,
    response: HttpCheckSchema,
  })

export const postServicesHaproxyConfigurationBackendsParentNameHttpChecksIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpCheckSchema,
    response: HttpCheckSchema,
  })

export const deleteServicesHaproxyConfigurationBackendsParentNameHttpChecksIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationBackendsParentNameHttpErrorRulesHandler = defineHandler(
  {
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: HttpErrorRulesSchema,
  },
)

export const putServicesHaproxyConfigurationBackendsParentNameHttpErrorRulesHandler = defineHandler(
  {
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpErrorRulesSchema,
    response: HttpErrorRulesSchema,
  },
)

export const getServicesHaproxyConfigurationBackendsParentNameHttpErrorRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: HttpErrorRuleSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameHttpErrorRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpErrorRuleSchema,
    response: HttpErrorRuleSchema,
  })

export const postServicesHaproxyConfigurationBackendsParentNameHttpErrorRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpErrorRuleSchema,
    response: HttpErrorRuleSchema,
  })

export const deleteServicesHaproxyConfigurationBackendsParentNameHttpErrorRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationBackendsParentNameHttpRequestRulesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: HttpRequestRulesSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameHttpRequestRulesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpRequestRulesSchema,
    response: HttpRequestRulesSchema,
  })

export const getServicesHaproxyConfigurationBackendsParentNameHttpRequestRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: HttpRequestRuleSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameHttpRequestRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpRequestRuleSchema,
    response: HttpRequestRuleSchema,
  })

export const postServicesHaproxyConfigurationBackendsParentNameHttpRequestRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpRequestRuleSchema,
    response: HttpRequestRuleSchema,
  })

export const deleteServicesHaproxyConfigurationBackendsParentNameHttpRequestRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationBackendsParentNameHttpResponseRulesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: HttpResponseRulesSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameHttpResponseRulesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpResponseRulesSchema,
    response: HttpResponseRulesSchema,
  })

export const getServicesHaproxyConfigurationBackendsParentNameHttpResponseRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: HttpResponseRuleSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameHttpResponseRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpResponseRuleSchema,
    response: HttpResponseRuleSchema,
  })

export const postServicesHaproxyConfigurationBackendsParentNameHttpResponseRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpResponseRuleSchema,
    response: HttpResponseRuleSchema,
  })

export const deleteServicesHaproxyConfigurationBackendsParentNameHttpResponseRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationBackendsParentNameLogTargetsHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: LogTargetsSchema,
})

export const putServicesHaproxyConfigurationBackendsParentNameLogTargetsHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: LogTargetsSchema,
  response: LogTargetsSchema,
})

export const getServicesHaproxyConfigurationBackendsParentNameLogTargetsIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: LogTargetSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameLogTargetsIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: LogTargetSchema,
    response: LogTargetSchema,
  })

export const postServicesHaproxyConfigurationBackendsParentNameLogTargetsIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: LogTargetSchema,
    response: LogTargetSchema,
  })

export const deleteServicesHaproxyConfigurationBackendsParentNameLogTargetsIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationBackendsParentNameServerSwitchingRulesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: ServerSwitchingRulesSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameServerSwitchingRulesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: ServerSwitchingRulesSchema,
    response: ServerSwitchingRulesSchema,
  })

export const getServicesHaproxyConfigurationBackendsParentNameServerSwitchingRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: ServerSwitchingRuleSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameServerSwitchingRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: ServerSwitchingRuleSchema,
    response: ServerSwitchingRuleSchema,
  })

export const postServicesHaproxyConfigurationBackendsParentNameServerSwitchingRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: ServerSwitchingRuleSchema,
    response: ServerSwitchingRuleSchema,
  })

export const deleteServicesHaproxyConfigurationBackendsParentNameServerSwitchingRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationBackendsParentNameServerTemplatesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: ServerTemplatesSchema,
  })

export const postServicesHaproxyConfigurationBackendsParentNameServerTemplatesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: ServerTemplateSchema,
    response: ServerTemplateSchema,
  })

export const getServicesHaproxyConfigurationBackendsParentNameServerTemplatesPrefixHandler =
  defineHandler({
    param: z.object({ prefix: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: ServerTemplateSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameServerTemplatesPrefixHandler =
  defineHandler({
    param: z.object({ prefix: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: ServerTemplateSchema,
    response: ServerTemplateSchema,
  })

export const deleteServicesHaproxyConfigurationBackendsParentNameServerTemplatesPrefixHandler =
  defineHandler({
    param: z.object({ prefix: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationBackendsParentNameServersHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: ServersSchema,
})

export const postServicesHaproxyConfigurationBackendsParentNameServersHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: ServerSchema,
  response: ServerSchema,
})

export const getServicesHaproxyConfigurationBackendsParentNameServersNameHandler = defineHandler({
  param: z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: ServerSchema,
})

export const putServicesHaproxyConfigurationBackendsParentNameServersNameHandler = defineHandler({
  param: z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: ServerSchema,
  response: ServerSchema,
})

export const deleteServicesHaproxyConfigurationBackendsParentNameServersNameHandler = defineHandler(
  {
    param: z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  },
)

export const getServicesHaproxyConfigurationBackendsParentNameStickRulesHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: StickRulesSchema,
})

export const putServicesHaproxyConfigurationBackendsParentNameStickRulesHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: StickRulesSchema,
  response: StickRulesSchema,
})

export const getServicesHaproxyConfigurationBackendsParentNameStickRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: StickRuleSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameStickRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: StickRuleSchema,
    response: StickRuleSchema,
  })

export const postServicesHaproxyConfigurationBackendsParentNameStickRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: StickRuleSchema,
    response: StickRuleSchema,
  })

export const deleteServicesHaproxyConfigurationBackendsParentNameStickRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationBackendsParentNameTcpChecksHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: TcpChecksSchema,
})

export const putServicesHaproxyConfigurationBackendsParentNameTcpChecksHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: TcpChecksSchema,
  response: TcpChecksSchema,
})

export const getServicesHaproxyConfigurationBackendsParentNameTcpChecksIndexHandler = defineHandler(
  {
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: TcpCheckSchema,
  },
)

export const putServicesHaproxyConfigurationBackendsParentNameTcpChecksIndexHandler = defineHandler(
  {
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: TcpCheckSchema,
    response: TcpCheckSchema,
  },
)

export const postServicesHaproxyConfigurationBackendsParentNameTcpChecksIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: TcpCheckSchema,
    response: TcpCheckSchema,
  })

export const deleteServicesHaproxyConfigurationBackendsParentNameTcpChecksIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationBackendsParentNameTcpRequestRulesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: TcpRequestRulesSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameTcpRequestRulesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: TcpRequestRulesSchema,
    response: TcpRequestRulesSchema,
  })

export const getServicesHaproxyConfigurationBackendsParentNameTcpRequestRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: TcpRequestRuleSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameTcpRequestRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: TcpRequestRuleSchema,
    response: TcpRequestRuleSchema,
  })

export const postServicesHaproxyConfigurationBackendsParentNameTcpRequestRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: TcpRequestRuleSchema,
    response: TcpRequestRuleSchema,
  })

export const deleteServicesHaproxyConfigurationBackendsParentNameTcpRequestRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationBackendsParentNameTcpResponseRulesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: TcpResponseRulesSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameTcpResponseRulesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: TcpResponseRulesSchema,
    response: TcpResponseRulesSchema,
  })

export const getServicesHaproxyConfigurationBackendsParentNameTcpResponseRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: TcpResponseRuleSchema,
  })

export const putServicesHaproxyConfigurationBackendsParentNameTcpResponseRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: TcpResponseRuleSchema,
    response: TcpResponseRuleSchema,
  })

export const postServicesHaproxyConfigurationBackendsParentNameTcpResponseRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: TcpResponseRuleSchema,
    response: TcpResponseRuleSchema,
  })

export const deleteServicesHaproxyConfigurationBackendsParentNameTcpResponseRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationCachesHandler = defineHandler({
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: CachesSchema,
})

export const postServicesHaproxyConfigurationCachesHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: CacheSchema,
  response: CacheSchema,
})

export const getServicesHaproxyConfigurationCachesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: CacheSchema,
})

export const putServicesHaproxyConfigurationCachesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: CacheSchema,
  response: CacheSchema,
})

export const deleteServicesHaproxyConfigurationCachesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
})

export const getServicesHaproxyConfigurationCrtStoresHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  response: CrtStoresSchema,
})

export const postServicesHaproxyConfigurationCrtStoresHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  json: CrtStoreSchema,
  response: CrtStoreSchema,
})

export const getServicesHaproxyConfigurationCrtStoresCrtStoreCrtLoadsHandler = defineHandler({
  param: z.object({ crt_store: z.string() }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: CrtLoadsSchema,
})

export const postServicesHaproxyConfigurationCrtStoresCrtStoreCrtLoadsHandler = defineHandler({
  param: z.object({ crt_store: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: CrtLoadSchema,
  response: CrtLoadSchema,
})

export const getServicesHaproxyConfigurationCrtStoresCrtStoreCrtLoadsCertificateHandler =
  defineHandler({
    param: z.object({ crt_store: z.string(), certificate: z.string() }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: CrtLoadSchema,
  })

export const putServicesHaproxyConfigurationCrtStoresCrtStoreCrtLoadsCertificateHandler =
  defineHandler({
    param: z.object({ crt_store: z.string(), certificate: z.string() }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: CrtLoadSchema,
    response: CrtLoadSchema,
  })

export const deleteServicesHaproxyConfigurationCrtStoresCrtStoreCrtLoadsCertificateHandler =
  defineHandler({
    param: z.object({ crt_store: z.string(), certificate: z.string() }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationCrtStoresNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  response: CrtStoreSchema,
})

export const putServicesHaproxyConfigurationCrtStoresNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  json: CrtStoreSchema,
  response: CrtStoreSchema,
})

export const deleteServicesHaproxyConfigurationCrtStoresNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
})

export const getServicesHaproxyConfigurationDefaultsHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  response: DefaultsSectionsSchema,
})

export const putServicesHaproxyConfigurationDefaultsHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  json: DefaultsSchema,
  response: DefaultsSchema,
})

export const postServicesHaproxyConfigurationDefaultsHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  json: DefaultsSchema,
  response: DefaultsSchema,
})

export const getServicesHaproxyConfigurationDefaultsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  response: DefaultsSchema,
})

export const putServicesHaproxyConfigurationDefaultsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  json: DefaultsSchema,
  response: DefaultsSchema,
})

export const deleteServicesHaproxyConfigurationDefaultsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
})

export const getServicesHaproxyConfigurationDefaultsParentNameAclsHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    acl_name: z.string().exactOptional(),
    transaction_id: z.string().exactOptional(),
  }),
  response: AclsSchema,
})

export const putServicesHaproxyConfigurationDefaultsParentNameAclsHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: AclsSchema,
  response: AclsSchema,
})

export const getServicesHaproxyConfigurationDefaultsParentNameAclsIndexHandler = defineHandler({
  param: z.object({
    index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
  }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: AclSchema,
})

export const putServicesHaproxyConfigurationDefaultsParentNameAclsIndexHandler = defineHandler({
  param: z.object({
    index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
  }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: AclSchema,
  response: AclSchema,
})

export const postServicesHaproxyConfigurationDefaultsParentNameAclsIndexHandler = defineHandler({
  param: z.object({
    index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
  }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: AclSchema,
  response: AclSchema,
})

export const deleteServicesHaproxyConfigurationDefaultsParentNameAclsIndexHandler = defineHandler({
  param: z.object({
    index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
  }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
})

export const getServicesHaproxyConfigurationDefaultsParentNameFilterConfigsHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: FilterConfigsSchema,
})

export const putServicesHaproxyConfigurationDefaultsParentNameFilterConfigsHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: FilterConfigsSchema,
  response: FilterConfigsSchema,
})

export const getServicesHaproxyConfigurationDefaultsParentNameFilterConfigsIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: FilterConfigSchema,
  })

export const putServicesHaproxyConfigurationDefaultsParentNameFilterConfigsIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: FilterConfigSchema,
    response: FilterConfigSchema,
  })

export const postServicesHaproxyConfigurationDefaultsParentNameFilterConfigsIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: FilterConfigSchema,
    response: FilterConfigSchema,
  })

export const deleteServicesHaproxyConfigurationDefaultsParentNameFilterConfigsIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationDefaultsParentNameFilterRulesHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: FilterRulesSchema,
})

export const putServicesHaproxyConfigurationDefaultsParentNameFilterRulesHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: FilterRulesSchema,
  response: FilterRulesSchema,
})

export const getServicesHaproxyConfigurationDefaultsParentNameFilterRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: FilterRuleSchema,
  })

export const putServicesHaproxyConfigurationDefaultsParentNameFilterRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: FilterRuleSchema,
    response: FilterRuleSchema,
  })

export const postServicesHaproxyConfigurationDefaultsParentNameFilterRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: FilterRuleSchema,
    response: FilterRuleSchema,
  })

export const deleteServicesHaproxyConfigurationDefaultsParentNameFilterRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationDefaultsParentNameFilterSequencesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: FilterSequencesSchema,
  })

export const putServicesHaproxyConfigurationDefaultsParentNameFilterSequencesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: FilterSequencesSchema,
    response: FilterSequencesSchema,
  })

export const getServicesHaproxyConfigurationDefaultsParentNameFilterSequencesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: FilterSequenceSchema,
  })

export const putServicesHaproxyConfigurationDefaultsParentNameFilterSequencesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: FilterSequenceSchema,
    response: FilterSequenceSchema,
  })

export const postServicesHaproxyConfigurationDefaultsParentNameFilterSequencesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: FilterSequenceSchema,
    response: FilterSequenceSchema,
  })

export const deleteServicesHaproxyConfigurationDefaultsParentNameFilterSequencesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRulesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: HttpAfterResponseRulesSchema,
  })

export const putServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRulesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpAfterResponseRulesSchema,
    response: HttpAfterResponseRulesSchema,
  })

export const getServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: HttpAfterResponseRuleSchema,
  })

export const putServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpAfterResponseRuleSchema,
    response: HttpAfterResponseRuleSchema,
  })

export const postServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpAfterResponseRuleSchema,
    response: HttpAfterResponseRuleSchema,
  })

export const deleteServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationDefaultsParentNameHttpChecksHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: HttpChecksSchema,
})

export const putServicesHaproxyConfigurationDefaultsParentNameHttpChecksHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: HttpChecksSchema,
  response: HttpChecksSchema,
})

export const getServicesHaproxyConfigurationDefaultsParentNameHttpChecksIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: HttpCheckSchema,
  })

export const putServicesHaproxyConfigurationDefaultsParentNameHttpChecksIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpCheckSchema,
    response: HttpCheckSchema,
  })

export const postServicesHaproxyConfigurationDefaultsParentNameHttpChecksIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpCheckSchema,
    response: HttpCheckSchema,
  })

export const deleteServicesHaproxyConfigurationDefaultsParentNameHttpChecksIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationDefaultsParentNameHttpErrorRulesHandler = defineHandler(
  {
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: HttpErrorRulesSchema,
  },
)

export const putServicesHaproxyConfigurationDefaultsParentNameHttpErrorRulesHandler = defineHandler(
  {
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpErrorRulesSchema,
    response: HttpErrorRulesSchema,
  },
)

export const getServicesHaproxyConfigurationDefaultsParentNameHttpErrorRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: HttpErrorRuleSchema,
  })

export const putServicesHaproxyConfigurationDefaultsParentNameHttpErrorRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpErrorRuleSchema,
    response: HttpErrorRuleSchema,
  })

export const postServicesHaproxyConfigurationDefaultsParentNameHttpErrorRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpErrorRuleSchema,
    response: HttpErrorRuleSchema,
  })

export const deleteServicesHaproxyConfigurationDefaultsParentNameHttpErrorRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationDefaultsParentNameHttpRequestRulesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: HttpRequestRulesSchema,
  })

export const putServicesHaproxyConfigurationDefaultsParentNameHttpRequestRulesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpRequestRulesSchema,
    response: HttpRequestRulesSchema,
  })

export const getServicesHaproxyConfigurationDefaultsParentNameHttpRequestRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: HttpRequestRuleSchema,
  })

export const putServicesHaproxyConfigurationDefaultsParentNameHttpRequestRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpRequestRuleSchema,
    response: HttpRequestRuleSchema,
  })

export const postServicesHaproxyConfigurationDefaultsParentNameHttpRequestRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpRequestRuleSchema,
    response: HttpRequestRuleSchema,
  })

export const deleteServicesHaproxyConfigurationDefaultsParentNameHttpRequestRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationDefaultsParentNameHttpResponseRulesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: HttpResponseRulesSchema,
  })

export const putServicesHaproxyConfigurationDefaultsParentNameHttpResponseRulesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpResponseRulesSchema,
    response: HttpResponseRulesSchema,
  })

export const getServicesHaproxyConfigurationDefaultsParentNameHttpResponseRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: HttpResponseRuleSchema,
  })

export const putServicesHaproxyConfigurationDefaultsParentNameHttpResponseRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpResponseRuleSchema,
    response: HttpResponseRuleSchema,
  })

export const postServicesHaproxyConfigurationDefaultsParentNameHttpResponseRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpResponseRuleSchema,
    response: HttpResponseRuleSchema,
  })

export const deleteServicesHaproxyConfigurationDefaultsParentNameHttpResponseRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationDefaultsParentNameLogTargetsHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: LogTargetsSchema,
})

export const putServicesHaproxyConfigurationDefaultsParentNameLogTargetsHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: LogTargetsSchema,
  response: LogTargetsSchema,
})

export const getServicesHaproxyConfigurationDefaultsParentNameLogTargetsIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: LogTargetSchema,
  })

export const putServicesHaproxyConfigurationDefaultsParentNameLogTargetsIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: LogTargetSchema,
    response: LogTargetSchema,
  })

export const postServicesHaproxyConfigurationDefaultsParentNameLogTargetsIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: LogTargetSchema,
    response: LogTargetSchema,
  })

export const deleteServicesHaproxyConfigurationDefaultsParentNameLogTargetsIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationDefaultsParentNameQuicInitialRulesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: QuicInitialRulesSchema,
  })

export const putServicesHaproxyConfigurationDefaultsParentNameQuicInitialRulesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: QuicInitialRulesSchema,
    response: QuicInitialRulesSchema,
  })

export const getServicesHaproxyConfigurationDefaultsParentNameQuicInitialRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: QuicInitialRuleSchema,
  })

export const putServicesHaproxyConfigurationDefaultsParentNameQuicInitialRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: QuicInitialRuleSchema,
    response: QuicInitialRuleSchema,
  })

export const postServicesHaproxyConfigurationDefaultsParentNameQuicInitialRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: QuicInitialRuleSchema,
    response: QuicInitialRuleSchema,
  })

export const deleteServicesHaproxyConfigurationDefaultsParentNameQuicInitialRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationDefaultsParentNameTcpChecksHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: TcpChecksSchema,
})

export const putServicesHaproxyConfigurationDefaultsParentNameTcpChecksHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: TcpChecksSchema,
  response: TcpChecksSchema,
})

export const getServicesHaproxyConfigurationDefaultsParentNameTcpChecksIndexHandler = defineHandler(
  {
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: TcpCheckSchema,
  },
)

export const putServicesHaproxyConfigurationDefaultsParentNameTcpChecksIndexHandler = defineHandler(
  {
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: TcpCheckSchema,
    response: TcpCheckSchema,
  },
)

export const postServicesHaproxyConfigurationDefaultsParentNameTcpChecksIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: TcpCheckSchema,
    response: TcpCheckSchema,
  })

export const deleteServicesHaproxyConfigurationDefaultsParentNameTcpChecksIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationDefaultsParentNameTcpRequestRulesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: TcpRequestRulesSchema,
  })

export const putServicesHaproxyConfigurationDefaultsParentNameTcpRequestRulesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: TcpRequestRulesSchema,
    response: TcpRequestRulesSchema,
  })

export const getServicesHaproxyConfigurationDefaultsParentNameTcpRequestRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: TcpRequestRuleSchema,
  })

export const putServicesHaproxyConfigurationDefaultsParentNameTcpRequestRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: TcpRequestRuleSchema,
    response: TcpRequestRuleSchema,
  })

export const postServicesHaproxyConfigurationDefaultsParentNameTcpRequestRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: TcpRequestRuleSchema,
    response: TcpRequestRuleSchema,
  })

export const deleteServicesHaproxyConfigurationDefaultsParentNameTcpRequestRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationDefaultsParentNameTcpResponseRulesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: TcpResponseRulesSchema,
  })

export const putServicesHaproxyConfigurationDefaultsParentNameTcpResponseRulesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: TcpResponseRulesSchema,
    response: TcpResponseRulesSchema,
  })

export const getServicesHaproxyConfigurationDefaultsParentNameTcpResponseRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: TcpResponseRuleSchema,
  })

export const putServicesHaproxyConfigurationDefaultsParentNameTcpResponseRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: TcpResponseRuleSchema,
    response: TcpResponseRuleSchema,
  })

export const postServicesHaproxyConfigurationDefaultsParentNameTcpResponseRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: TcpResponseRuleSchema,
    response: TcpResponseRuleSchema,
  })

export const deleteServicesHaproxyConfigurationDefaultsParentNameTcpResponseRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationFcgiAppsHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  response: FcgiAppsSchema,
})

export const postServicesHaproxyConfigurationFcgiAppsHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  json: FcgiAppSchema,
  response: FcgiAppSchema,
})

export const getServicesHaproxyConfigurationFcgiAppsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  response: FcgiAppSchema,
})

export const putServicesHaproxyConfigurationFcgiAppsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  json: FcgiAppSchema,
  response: FcgiAppSchema,
})

export const deleteServicesHaproxyConfigurationFcgiAppsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
})

export const getServicesHaproxyConfigurationFcgiAppsParentNameAclsHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    acl_name: z.string().exactOptional(),
    transaction_id: z.string().exactOptional(),
  }),
  response: AclsSchema,
})

export const putServicesHaproxyConfigurationFcgiAppsParentNameAclsHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: AclsSchema,
  response: AclsSchema,
})

export const getServicesHaproxyConfigurationFcgiAppsParentNameAclsIndexHandler = defineHandler({
  param: z.object({
    index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
  }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: AclSchema,
})

export const putServicesHaproxyConfigurationFcgiAppsParentNameAclsIndexHandler = defineHandler({
  param: z.object({
    index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
  }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: AclSchema,
  response: AclSchema,
})

export const postServicesHaproxyConfigurationFcgiAppsParentNameAclsIndexHandler = defineHandler({
  param: z.object({
    index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
  }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: AclSchema,
  response: AclSchema,
})

export const deleteServicesHaproxyConfigurationFcgiAppsParentNameAclsIndexHandler = defineHandler({
  param: z.object({
    index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
  }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
})

export const getServicesHaproxyConfigurationFrontendsHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  response: FrontendsSchema,
})

export const postServicesHaproxyConfigurationFrontendsHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  json: FrontendSchema,
  response: FrontendSchema,
})

export const getServicesHaproxyConfigurationFrontendsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  response: FrontendSchema,
})

export const putServicesHaproxyConfigurationFrontendsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  json: FrontendSchema,
  response: FrontendSchema,
})

export const deleteServicesHaproxyConfigurationFrontendsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
})

export const getServicesHaproxyConfigurationFrontendsParentNameAclsHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    acl_name: z.string().exactOptional(),
    transaction_id: z.string().exactOptional(),
  }),
  response: AclsSchema,
})

export const putServicesHaproxyConfigurationFrontendsParentNameAclsHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: AclsSchema,
  response: AclsSchema,
})

export const getServicesHaproxyConfigurationFrontendsParentNameAclsIndexHandler = defineHandler({
  param: z.object({
    index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
  }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: AclSchema,
})

export const putServicesHaproxyConfigurationFrontendsParentNameAclsIndexHandler = defineHandler({
  param: z.object({
    index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
  }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: AclSchema,
  response: AclSchema,
})

export const postServicesHaproxyConfigurationFrontendsParentNameAclsIndexHandler = defineHandler({
  param: z.object({
    index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
  }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: AclSchema,
  response: AclSchema,
})

export const deleteServicesHaproxyConfigurationFrontendsParentNameAclsIndexHandler = defineHandler({
  param: z.object({
    index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
  }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
})

export const getServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRulesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: BackendSwitchingRulesSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRulesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: BackendSwitchingRulesSchema,
    response: BackendSwitchingRulesSchema,
  })

export const getServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: BackendSwitchingRuleSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: BackendSwitchingRuleSchema,
    response: BackendSwitchingRuleSchema,
  })

export const postServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: BackendSwitchingRuleSchema,
    response: BackendSwitchingRuleSchema,
  })

export const deleteServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationFrontendsParentNameBindsHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: BindsSchema,
})

export const postServicesHaproxyConfigurationFrontendsParentNameBindsHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: BindSchema,
  response: BindSchema,
})

export const getServicesHaproxyConfigurationFrontendsParentNameBindsNameHandler = defineHandler({
  param: z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: BindSchema,
})

export const putServicesHaproxyConfigurationFrontendsParentNameBindsNameHandler = defineHandler({
  param: z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: BindSchema,
  response: BindSchema,
})

export const deleteServicesHaproxyConfigurationFrontendsParentNameBindsNameHandler = defineHandler({
  param: z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
})

export const getServicesHaproxyConfigurationFrontendsParentNameCapturesHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: CapturesSchema,
})

export const putServicesHaproxyConfigurationFrontendsParentNameCapturesHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: CapturesSchema,
  response: CapturesSchema,
})

export const getServicesHaproxyConfigurationFrontendsParentNameCapturesIndexHandler = defineHandler(
  {
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: CaptureSchema,
  },
)

export const putServicesHaproxyConfigurationFrontendsParentNameCapturesIndexHandler = defineHandler(
  {
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: CaptureSchema,
    response: CaptureSchema,
  },
)

export const postServicesHaproxyConfigurationFrontendsParentNameCapturesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: CaptureSchema,
    response: CaptureSchema,
  })

export const deleteServicesHaproxyConfigurationFrontendsParentNameCapturesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationFrontendsParentNameFilterConfigsHandler = defineHandler(
  {
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: FilterConfigsSchema,
  },
)

export const putServicesHaproxyConfigurationFrontendsParentNameFilterConfigsHandler = defineHandler(
  {
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: FilterConfigsSchema,
    response: FilterConfigsSchema,
  },
)

export const getServicesHaproxyConfigurationFrontendsParentNameFilterConfigsIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: FilterConfigSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameFilterConfigsIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: FilterConfigSchema,
    response: FilterConfigSchema,
  })

export const postServicesHaproxyConfigurationFrontendsParentNameFilterConfigsIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: FilterConfigSchema,
    response: FilterConfigSchema,
  })

export const deleteServicesHaproxyConfigurationFrontendsParentNameFilterConfigsIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationFrontendsParentNameFilterRulesHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: FilterRulesSchema,
})

export const putServicesHaproxyConfigurationFrontendsParentNameFilterRulesHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: FilterRulesSchema,
  response: FilterRulesSchema,
})

export const getServicesHaproxyConfigurationFrontendsParentNameFilterRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: FilterRuleSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameFilterRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: FilterRuleSchema,
    response: FilterRuleSchema,
  })

export const postServicesHaproxyConfigurationFrontendsParentNameFilterRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: FilterRuleSchema,
    response: FilterRuleSchema,
  })

export const deleteServicesHaproxyConfigurationFrontendsParentNameFilterRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationFrontendsParentNameFilterSequencesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: FilterSequencesSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameFilterSequencesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: FilterSequencesSchema,
    response: FilterSequencesSchema,
  })

export const getServicesHaproxyConfigurationFrontendsParentNameFilterSequencesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: FilterSequenceSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameFilterSequencesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: FilterSequenceSchema,
    response: FilterSequenceSchema,
  })

export const postServicesHaproxyConfigurationFrontendsParentNameFilterSequencesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: FilterSequenceSchema,
    response: FilterSequenceSchema,
  })

export const deleteServicesHaproxyConfigurationFrontendsParentNameFilterSequencesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationFrontendsParentNameFiltersHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: FiltersSchema,
})

export const putServicesHaproxyConfigurationFrontendsParentNameFiltersHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: FiltersSchema,
  response: FiltersSchema,
})

export const getServicesHaproxyConfigurationFrontendsParentNameFiltersIndexHandler = defineHandler({
  param: z.object({
    index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
  }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: FilterSchema,
})

export const putServicesHaproxyConfigurationFrontendsParentNameFiltersIndexHandler = defineHandler({
  param: z.object({
    index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
  }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: FilterSchema,
  response: FilterSchema,
})

export const postServicesHaproxyConfigurationFrontendsParentNameFiltersIndexHandler = defineHandler(
  {
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: FilterSchema,
    response: FilterSchema,
  },
)

export const deleteServicesHaproxyConfigurationFrontendsParentNameFiltersIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationFrontendsParentNameForceBeSwitchesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: ForceBeSwitchesSchema,
  })

export const postServicesHaproxyConfigurationFrontendsParentNameForceBeSwitchesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: ForceBeSwitchSchema,
    response: ForceBeSwitchSchema,
  })

export const getServicesHaproxyConfigurationFrontendsParentNameForceBeSwitchesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: ForceBeSwitchSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameForceBeSwitchesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: ForceBeSwitchSchema,
    response: ForceBeSwitchSchema,
  })

export const deleteServicesHaproxyConfigurationFrontendsParentNameForceBeSwitchesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRulesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: HttpAfterResponseRulesSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRulesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpAfterResponseRulesSchema,
    response: HttpAfterResponseRulesSchema,
  })

export const getServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: HttpAfterResponseRuleSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpAfterResponseRuleSchema,
    response: HttpAfterResponseRuleSchema,
  })

export const postServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpAfterResponseRuleSchema,
    response: HttpAfterResponseRuleSchema,
  })

export const deleteServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationFrontendsParentNameHttpErrorRulesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: HttpErrorRulesSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameHttpErrorRulesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpErrorRulesSchema,
    response: HttpErrorRulesSchema,
  })

export const getServicesHaproxyConfigurationFrontendsParentNameHttpErrorRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: HttpErrorRuleSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameHttpErrorRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpErrorRuleSchema,
    response: HttpErrorRuleSchema,
  })

export const postServicesHaproxyConfigurationFrontendsParentNameHttpErrorRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpErrorRuleSchema,
    response: HttpErrorRuleSchema,
  })

export const deleteServicesHaproxyConfigurationFrontendsParentNameHttpErrorRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationFrontendsParentNameHttpRequestRulesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: HttpRequestRulesSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameHttpRequestRulesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpRequestRulesSchema,
    response: HttpRequestRulesSchema,
  })

export const getServicesHaproxyConfigurationFrontendsParentNameHttpRequestRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: HttpRequestRuleSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameHttpRequestRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpRequestRuleSchema,
    response: HttpRequestRuleSchema,
  })

export const postServicesHaproxyConfigurationFrontendsParentNameHttpRequestRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpRequestRuleSchema,
    response: HttpRequestRuleSchema,
  })

export const deleteServicesHaproxyConfigurationFrontendsParentNameHttpRequestRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationFrontendsParentNameHttpResponseRulesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: HttpResponseRulesSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameHttpResponseRulesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpResponseRulesSchema,
    response: HttpResponseRulesSchema,
  })

export const getServicesHaproxyConfigurationFrontendsParentNameHttpResponseRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: HttpResponseRuleSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameHttpResponseRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpResponseRuleSchema,
    response: HttpResponseRuleSchema,
  })

export const postServicesHaproxyConfigurationFrontendsParentNameHttpResponseRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpResponseRuleSchema,
    response: HttpResponseRuleSchema,
  })

export const deleteServicesHaproxyConfigurationFrontendsParentNameHttpResponseRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationFrontendsParentNameLogTargetsHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: LogTargetsSchema,
})

export const putServicesHaproxyConfigurationFrontendsParentNameLogTargetsHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: LogTargetsSchema,
  response: LogTargetsSchema,
})

export const getServicesHaproxyConfigurationFrontendsParentNameLogTargetsIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: LogTargetSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameLogTargetsIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: LogTargetSchema,
    response: LogTargetSchema,
  })

export const postServicesHaproxyConfigurationFrontendsParentNameLogTargetsIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: LogTargetSchema,
    response: LogTargetSchema,
  })

export const deleteServicesHaproxyConfigurationFrontendsParentNameLogTargetsIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationFrontendsParentNameQuicInitialRulesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: QuicInitialRulesSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameQuicInitialRulesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: QuicInitialRulesSchema,
    response: QuicInitialRulesSchema,
  })

export const getServicesHaproxyConfigurationFrontendsParentNameQuicInitialRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: QuicInitialRuleSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameQuicInitialRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: QuicInitialRuleSchema,
    response: QuicInitialRuleSchema,
  })

export const postServicesHaproxyConfigurationFrontendsParentNameQuicInitialRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: QuicInitialRuleSchema,
    response: QuicInitialRuleSchema,
  })

export const deleteServicesHaproxyConfigurationFrontendsParentNameQuicInitialRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationFrontendsParentNameSslFrontUsesHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: SslFrontUsesSchema,
})

export const postServicesHaproxyConfigurationFrontendsParentNameSslFrontUsesHandler = defineHandler(
  {
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: SslFrontUseSchema,
    response: SslFrontUseSchema,
  },
)

export const getServicesHaproxyConfigurationFrontendsParentNameSslFrontUsesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: SslFrontUseSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameSslFrontUsesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: SslFrontUseSchema,
    response: SslFrontUseSchema,
  })

export const deleteServicesHaproxyConfigurationFrontendsParentNameSslFrontUsesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationFrontendsParentNameTcpRequestRulesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: TcpRequestRulesSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameTcpRequestRulesHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: TcpRequestRulesSchema,
    response: TcpRequestRulesSchema,
  })

export const getServicesHaproxyConfigurationFrontendsParentNameTcpRequestRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: TcpRequestRuleSchema,
  })

export const putServicesHaproxyConfigurationFrontendsParentNameTcpRequestRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: TcpRequestRuleSchema,
    response: TcpRequestRuleSchema,
  })

export const postServicesHaproxyConfigurationFrontendsParentNameTcpRequestRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: TcpRequestRuleSchema,
    response: TcpRequestRuleSchema,
  })

export const deleteServicesHaproxyConfigurationFrontendsParentNameTcpRequestRulesIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationGlobalHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  response: GlobalSchema,
})

export const putServicesHaproxyConfigurationGlobalHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  json: GlobalSchema,
  response: GlobalSchema,
})

export const getServicesHaproxyConfigurationGlobalLogTargetsHandler = defineHandler({
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: LogTargetsSchema,
})

export const putServicesHaproxyConfigurationGlobalLogTargetsHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: LogTargetsSchema,
  response: LogTargetsSchema,
})

export const getServicesHaproxyConfigurationGlobalLogTargetsIndexHandler = defineHandler({
  param: z.object({
    index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: LogTargetSchema,
})

export const putServicesHaproxyConfigurationGlobalLogTargetsIndexHandler = defineHandler({
  param: z.object({
    index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: LogTargetSchema,
  response: LogTargetSchema,
})

export const postServicesHaproxyConfigurationGlobalLogTargetsIndexHandler = defineHandler({
  param: z.object({
    index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: LogTargetSchema,
  response: LogTargetSchema,
})

export const deleteServicesHaproxyConfigurationGlobalLogTargetsIndexHandler = defineHandler({
  param: z.object({
    index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
})

export const getServicesHaproxyConfigurationGroupsHandler = defineHandler({
  query: z.object({ userlist: z.string(), transaction_id: z.string().exactOptional() }),
  response: GroupsSchema,
})

export const postServicesHaproxyConfigurationGroupsHandler = defineHandler({
  query: z.object({
    userlist: z.string(),
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: GroupSchema,
  response: GroupSchema,
})

export const getServicesHaproxyConfigurationGroupsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({ userlist: z.string(), transaction_id: z.string().exactOptional() }),
  response: GroupSchema,
})

export const putServicesHaproxyConfigurationGroupsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    userlist: z.string(),
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: GroupSchema,
  response: GroupSchema,
})

export const deleteServicesHaproxyConfigurationGroupsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    userlist: z.string(),
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
})

export const getServicesHaproxyConfigurationHealthchecksHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  response: HealthChecksSchema,
})

export const postServicesHaproxyConfigurationHealthchecksHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  json: HealthCheckSchema,
  response: HealthCheckSchema,
})

export const getServicesHaproxyConfigurationHealthchecksNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  response: HealthCheckSchema,
})

export const putServicesHaproxyConfigurationHealthchecksNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  json: HealthCheckSchema,
  response: HealthCheckSchema,
})

export const deleteServicesHaproxyConfigurationHealthchecksNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
})

export const getServicesHaproxyConfigurationHealthchecksParentNameHttpChecksHandler = defineHandler(
  {
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: HttpChecksSchema,
  },
)

export const putServicesHaproxyConfigurationHealthchecksParentNameHttpChecksHandler = defineHandler(
  {
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpChecksSchema,
    response: HttpChecksSchema,
  },
)

export const getServicesHaproxyConfigurationHealthchecksParentNameHttpChecksIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: HttpCheckSchema,
  })

export const putServicesHaproxyConfigurationHealthchecksParentNameHttpChecksIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpCheckSchema,
    response: HttpCheckSchema,
  })

export const postServicesHaproxyConfigurationHealthchecksParentNameHttpChecksIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: HttpCheckSchema,
    response: HttpCheckSchema,
  })

export const deleteServicesHaproxyConfigurationHealthchecksParentNameHttpChecksIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationHealthchecksParentNameTcpChecksHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: TcpChecksSchema,
})

export const putServicesHaproxyConfigurationHealthchecksParentNameTcpChecksHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: TcpChecksSchema,
  response: TcpChecksSchema,
})

export const getServicesHaproxyConfigurationHealthchecksParentNameTcpChecksIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: TcpCheckSchema,
  })

export const putServicesHaproxyConfigurationHealthchecksParentNameTcpChecksIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: TcpCheckSchema,
    response: TcpCheckSchema,
  })

export const postServicesHaproxyConfigurationHealthchecksParentNameTcpChecksIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: TcpCheckSchema,
    response: TcpCheckSchema,
  })

export const deleteServicesHaproxyConfigurationHealthchecksParentNameTcpChecksIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationHttpErrorsSectionsHandler = defineHandler({
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: HttpErrorsSectionsSchema,
})

export const postServicesHaproxyConfigurationHttpErrorsSectionsHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: HttpErrorsSectionSchema,
  response: HttpErrorsSectionSchema,
})

export const getServicesHaproxyConfigurationHttpErrorsSectionsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: HttpErrorsSectionSchema,
})

export const putServicesHaproxyConfigurationHttpErrorsSectionsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: HttpErrorsSectionSchema,
  response: HttpErrorsSectionSchema,
})

export const deleteServicesHaproxyConfigurationHttpErrorsSectionsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
})

export const getServicesHaproxyConfigurationHttpHardeningsHandler = defineHandler({
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: HttpHardeningsSchema,
})

export const postServicesHaproxyConfigurationHttpHardeningsHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: HttpHardeningSchema,
  response: HttpHardeningSchema,
})

export const getServicesHaproxyConfigurationHttpHardeningsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: HttpHardeningSchema,
})

export const putServicesHaproxyConfigurationHttpHardeningsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: HttpHardeningSchema,
  response: HttpHardeningSchema,
})

export const deleteServicesHaproxyConfigurationHttpHardeningsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
})

export const getServicesHaproxyConfigurationLogForwardsHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  response: LogForwardsSchema,
})

export const postServicesHaproxyConfigurationLogForwardsHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  json: LogForwardSchema,
  response: LogForwardSchema,
})

export const getServicesHaproxyConfigurationLogForwardsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  response: LogForwardSchema,
})

export const putServicesHaproxyConfigurationLogForwardsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  json: LogForwardSchema,
  response: LogForwardSchema,
})

export const deleteServicesHaproxyConfigurationLogForwardsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
})

export const getServicesHaproxyConfigurationLogForwardsParentNameBindsHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: BindsSchema,
})

export const postServicesHaproxyConfigurationLogForwardsParentNameBindsHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: BindSchema,
  response: BindSchema,
})

export const getServicesHaproxyConfigurationLogForwardsParentNameBindsNameHandler = defineHandler({
  param: z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: BindSchema,
})

export const putServicesHaproxyConfigurationLogForwardsParentNameBindsNameHandler = defineHandler({
  param: z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: BindSchema,
  response: BindSchema,
})

export const deleteServicesHaproxyConfigurationLogForwardsParentNameBindsNameHandler =
  defineHandler({
    param: z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationLogForwardsParentNameDgramBindsHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: DgramBindsSchema,
})

export const postServicesHaproxyConfigurationLogForwardsParentNameDgramBindsHandler = defineHandler(
  {
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: DgramBindSchema,
    response: DgramBindSchema,
  },
)

export const getServicesHaproxyConfigurationLogForwardsParentNameDgramBindsNameHandler =
  defineHandler({
    param: z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: DgramBindSchema,
  })

export const putServicesHaproxyConfigurationLogForwardsParentNameDgramBindsNameHandler =
  defineHandler({
    param: z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: DgramBindSchema,
    response: DgramBindSchema,
  })

export const deleteServicesHaproxyConfigurationLogForwardsParentNameDgramBindsNameHandler =
  defineHandler({
    param: z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationLogForwardsParentNameLogTargetsHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: LogTargetsSchema,
})

export const putServicesHaproxyConfigurationLogForwardsParentNameLogTargetsHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: LogTargetsSchema,
  response: LogTargetsSchema,
})

export const getServicesHaproxyConfigurationLogForwardsParentNameLogTargetsIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: LogTargetSchema,
  })

export const putServicesHaproxyConfigurationLogForwardsParentNameLogTargetsIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: LogTargetSchema,
    response: LogTargetSchema,
  })

export const postServicesHaproxyConfigurationLogForwardsParentNameLogTargetsIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: LogTargetSchema,
    response: LogTargetSchema,
  })

export const deleteServicesHaproxyConfigurationLogForwardsParentNameLogTargetsIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationLogProfilesHandler = defineHandler({
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: LogProfilesSchema,
})

export const postServicesHaproxyConfigurationLogProfilesHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: LogProfileSchema,
  response: LogProfileSchema,
})

export const getServicesHaproxyConfigurationLogProfilesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: LogProfileSchema,
})

export const putServicesHaproxyConfigurationLogProfilesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: LogProfileSchema,
  response: LogProfileSchema,
})

export const deleteServicesHaproxyConfigurationLogProfilesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
})

export const getServicesHaproxyConfigurationLoggersSectionsHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  response: LoggersSectionsSchema,
})

export const postServicesHaproxyConfigurationLoggersSectionsHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  json: LoggersSectionSchema,
  response: LoggersSectionSchema,
})

export const getServicesHaproxyConfigurationLoggersSectionsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  response: LoggersSectionSchema,
})

export const putServicesHaproxyConfigurationLoggersSectionsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  json: LoggersSectionSchema,
  response: LoggersSectionSchema,
})

export const deleteServicesHaproxyConfigurationLoggersSectionsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
})

export const getServicesHaproxyConfigurationLoggersSectionsParentNameLogTargetsHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: LogTargetsSchema,
  })

export const putServicesHaproxyConfigurationLoggersSectionsParentNameLogTargetsHandler =
  defineHandler({
    param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: LogTargetsSchema,
    response: LogTargetsSchema,
  })

export const getServicesHaproxyConfigurationLoggersSectionsParentNameLogTargetsIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: LogTargetSchema,
  })

export const putServicesHaproxyConfigurationLoggersSectionsParentNameLogTargetsIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: LogTargetSchema,
    response: LogTargetSchema,
  })

export const postServicesHaproxyConfigurationLoggersSectionsParentNameLogTargetsIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
    json: LogTargetSchema,
    response: LogTargetSchema,
  })

export const deleteServicesHaproxyConfigurationLoggersSectionsParentNameLogTargetsIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationMailerEntriesHandler = defineHandler({
  query: z.object({ mailers_section: z.string(), transaction_id: z.string().exactOptional() }),
  response: MailerEntriesSchema,
})

export const postServicesHaproxyConfigurationMailerEntriesHandler = defineHandler({
  query: z.object({
    mailers_section: z.string(),
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: MailerEntrySchema,
  response: MailerEntrySchema,
})

export const getServicesHaproxyConfigurationMailerEntriesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({ mailers_section: z.string(), transaction_id: z.string().exactOptional() }),
  response: MailerEntrySchema,
})

export const putServicesHaproxyConfigurationMailerEntriesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    mailers_section: z.string(),
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: MailerEntrySchema,
  response: MailerEntrySchema,
})

export const deleteServicesHaproxyConfigurationMailerEntriesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    mailers_section: z.string(),
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
})

export const getServicesHaproxyConfigurationMailersSectionHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  response: MailersSectionsSchema,
})

export const postServicesHaproxyConfigurationMailersSectionHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  json: MailersSectionSchema,
  response: MailersSectionSchema,
})

export const getServicesHaproxyConfigurationMailersSectionNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  response: MailersSectionSchema,
})

export const putServicesHaproxyConfigurationMailersSectionNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  json: MailersSectionSchema,
  response: MailersSectionSchema,
})

export const deleteServicesHaproxyConfigurationMailersSectionNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
})

export const getServicesHaproxyConfigurationNameserversHandler = defineHandler({
  query: z.object({ resolver: z.string(), transaction_id: z.string().exactOptional() }),
  response: NameserversSchema,
})

export const postServicesHaproxyConfigurationNameserversHandler = defineHandler({
  query: z.object({
    resolver: z.string(),
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: NameserverSchema,
  response: NameserverSchema,
})

export const getServicesHaproxyConfigurationNameserversNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({ resolver: z.string(), transaction_id: z.string().exactOptional() }),
  response: NameserverSchema,
})

export const putServicesHaproxyConfigurationNameserversNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    resolver: z.string(),
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: NameserverSchema,
  response: NameserverSchema,
})

export const deleteServicesHaproxyConfigurationNameserversNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    resolver: z.string(),
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
})

export const getServicesHaproxyConfigurationPeerEntriesHandler = defineHandler({
  query: z.object({ peer_section: z.string(), transaction_id: z.string().exactOptional() }),
  response: PeerEntriesSchema,
})

export const postServicesHaproxyConfigurationPeerEntriesHandler = defineHandler({
  query: z.object({
    peer_section: z.string(),
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: PeerEntrySchema,
  response: PeerEntrySchema,
})

export const getServicesHaproxyConfigurationPeerEntriesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({ peer_section: z.string(), transaction_id: z.string().exactOptional() }),
  response: PeerEntrySchema,
})

export const putServicesHaproxyConfigurationPeerEntriesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    peer_section: z.string(),
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: PeerEntrySchema,
  response: PeerEntrySchema,
})

export const deleteServicesHaproxyConfigurationPeerEntriesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    peer_section: z.string(),
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
})

export const getServicesHaproxyConfigurationPeerSectionHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  response: PeerSectionsSchema,
})

export const postServicesHaproxyConfigurationPeerSectionHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  json: PeerSectionSchema,
  response: PeerSectionSchema,
})

export const getServicesHaproxyConfigurationPeerSectionNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  response: PeerSectionSchema,
})

export const deleteServicesHaproxyConfigurationPeerSectionNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
})

export const getServicesHaproxyConfigurationPeersParentNameBindsHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: BindsSchema,
})

export const postServicesHaproxyConfigurationPeersParentNameBindsHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: BindSchema,
  response: BindSchema,
})

export const getServicesHaproxyConfigurationPeersParentNameBindsNameHandler = defineHandler({
  param: z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: BindSchema,
})

export const putServicesHaproxyConfigurationPeersParentNameBindsNameHandler = defineHandler({
  param: z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: BindSchema,
  response: BindSchema,
})

export const deleteServicesHaproxyConfigurationPeersParentNameBindsNameHandler = defineHandler({
  param: z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
})

export const getServicesHaproxyConfigurationPeersParentNameLogTargetsHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: LogTargetsSchema,
})

export const putServicesHaproxyConfigurationPeersParentNameLogTargetsHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: LogTargetsSchema,
  response: LogTargetsSchema,
})

export const getServicesHaproxyConfigurationPeersParentNameLogTargetsIndexHandler = defineHandler({
  param: z.object({
    index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
  }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: LogTargetSchema,
})

export const putServicesHaproxyConfigurationPeersParentNameLogTargetsIndexHandler = defineHandler({
  param: z.object({
    index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
  }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: LogTargetSchema,
  response: LogTargetSchema,
})

export const postServicesHaproxyConfigurationPeersParentNameLogTargetsIndexHandler = defineHandler({
  param: z.object({
    index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
  }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: LogTargetSchema,
  response: LogTargetSchema,
})

export const deleteServicesHaproxyConfigurationPeersParentNameLogTargetsIndexHandler =
  defineHandler({
    param: z.object({
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      force_reload: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getServicesHaproxyConfigurationPeersParentNameServersHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: ServersSchema,
})

export const postServicesHaproxyConfigurationPeersParentNameServersHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: ServerSchema,
  response: ServerSchema,
})

export const getServicesHaproxyConfigurationPeersParentNameServersNameHandler = defineHandler({
  param: z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: ServerSchema,
})

export const putServicesHaproxyConfigurationPeersParentNameServersNameHandler = defineHandler({
  param: z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: ServerSchema,
  response: ServerSchema,
})

export const deleteServicesHaproxyConfigurationPeersParentNameServersNameHandler = defineHandler({
  param: z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
})

export const getServicesHaproxyConfigurationPeersParentNameTablesHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: TablesSchema,
})

export const postServicesHaproxyConfigurationPeersParentNameTablesHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: TableSchema,
  response: TableSchema,
})

export const getServicesHaproxyConfigurationPeersParentNameTablesNameHandler = defineHandler({
  param: z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: TableSchema,
})

export const putServicesHaproxyConfigurationPeersParentNameTablesNameHandler = defineHandler({
  param: z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: TableSchema,
  response: TableSchema,
})

export const deleteServicesHaproxyConfigurationPeersParentNameTablesNameHandler = defineHandler({
  param: z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
})

export const getServicesHaproxyConfigurationRawHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const postServicesHaproxyConfigurationRawHandler = defineHandler({
  query: z.object({
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
    skip_version: z.stringbool().default(false).exactOptional(),
    skip_reload: z.stringbool().default(false).exactOptional(),
    only_validate: z.stringbool().default(false).exactOptional(),
  }),
  header: z.object({ 'x-runtime-actions': z.string().exactOptional() }),
})

export const getServicesHaproxyConfigurationResolversHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  response: ResolversSchema,
})

export const postServicesHaproxyConfigurationResolversHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  json: ResolverSchema,
  response: ResolverSchema,
})

export const getServicesHaproxyConfigurationResolversNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  response: ResolverSchema,
})

export const putServicesHaproxyConfigurationResolversNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  json: ResolverSchema,
  response: ResolverSchema,
})

export const deleteServicesHaproxyConfigurationResolversNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
})

export const getServicesHaproxyConfigurationRingsHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  response: RingsSchema,
})

export const postServicesHaproxyConfigurationRingsHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  json: RingSchema,
  response: RingSchema,
})

export const getServicesHaproxyConfigurationRingsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  response: RingSchema,
})

export const putServicesHaproxyConfigurationRingsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  json: RingSchema,
  response: RingSchema,
})

export const deleteServicesHaproxyConfigurationRingsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
})

export const getServicesHaproxyConfigurationRingsParentNameServersHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: ServersSchema,
})

export const postServicesHaproxyConfigurationRingsParentNameServersHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: ServerSchema,
  response: ServerSchema,
})

export const getServicesHaproxyConfigurationRingsParentNameServersNameHandler = defineHandler({
  param: z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: ServerSchema,
})

export const putServicesHaproxyConfigurationRingsParentNameServersNameHandler = defineHandler({
  param: z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: ServerSchema,
  response: ServerSchema,
})

export const deleteServicesHaproxyConfigurationRingsParentNameServersNameHandler = defineHandler({
  param: z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
})

export const getServicesHaproxyConfigurationTracesHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  response: TracesSchema,
})

export const putServicesHaproxyConfigurationTracesHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  json: TracesSchema,
  response: TracesSchema,
})

export const postServicesHaproxyConfigurationTracesHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: TracesSchema,
  response: TracesSchema,
})

export const deleteServicesHaproxyConfigurationTracesHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
})

export const postServicesHaproxyConfigurationTracesEntriesHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: TraceEntrySchema,
  response: TraceEntrySchema,
})

export const deleteServicesHaproxyConfigurationTracesEntriesHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: TraceEntrySchema,
})

export const getServicesHaproxyConfigurationUserlistsHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  response: UserlistsSchema,
})

export const postServicesHaproxyConfigurationUserlistsHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  json: UserlistSchema,
  response: UserlistSchema,
})

export const getServicesHaproxyConfigurationUserlistsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    full_section: z.stringbool().default(false).exactOptional(),
  }),
  response: UserlistSchema,
})

export const deleteServicesHaproxyConfigurationUserlistsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
})

export const getServicesHaproxyConfigurationUsersHandler = defineHandler({
  query: z.object({ userlist: z.string(), transaction_id: z.string().exactOptional() }),
  response: UsersSchema,
})

export const postServicesHaproxyConfigurationUsersHandler = defineHandler({
  query: z.object({
    userlist: z.string(),
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: UserSchema,
  response: UserSchema,
})

export const getServicesHaproxyConfigurationUsersUsernameHandler = defineHandler({
  param: z.object({ username: z.string() }),
  query: z.object({ userlist: z.string(), transaction_id: z.string().exactOptional() }),
  response: UserSchema,
})

export const putServicesHaproxyConfigurationUsersUsernameHandler = defineHandler({
  param: z.object({ username: z.string() }),
  query: z.object({
    userlist: z.string(),
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: UserSchema,
  response: UserSchema,
})

export const deleteServicesHaproxyConfigurationUsersUsernameHandler = defineHandler({
  param: z.object({ username: z.string() }),
  query: z.object({
    userlist: z.string(),
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
})

export const getServicesHaproxyConfigurationVersionHandler = defineHandler({
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: z.int(),
})

export const getServicesHaproxyReloadsHandler = defineHandler({ response: ReloadsSchema })

export const getServicesHaproxyReloadsIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^\d{4}-\d{2}-\d{2}-\d+$/) }),
  response: ReloadSchema,
})

export const getServicesHaproxyRuntimeHandler = defineHandler({ response: EndpointsSchema })

export const getServicesHaproxyRuntimeAclsHandler = defineHandler({ response: AclFilesSchema })

export const getServicesHaproxyRuntimeAclsIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  response: AclFileSchema,
})

export const getServicesHaproxyRuntimeAclsParentNameEntriesHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  response: AclFilesEntriesSchema,
})

export const putServicesHaproxyRuntimeAclsParentNameEntriesHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  json: AclFilesEntriesSchema,
  response: AclFilesEntriesSchema,
})

export const postServicesHaproxyRuntimeAclsParentNameEntriesHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  json: AclFileEntrySchema,
  response: AclFileEntrySchema,
})

export const getServicesHaproxyRuntimeAclsParentNameEntriesIdHandler = defineHandler({
  param: z.object({
    parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    id: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
  }),
  response: AclFileEntrySchema,
})

export const deleteServicesHaproxyRuntimeAclsParentNameEntriesIdHandler = defineHandler({
  param: z.object({
    parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    id: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
  }),
})

export const getServicesHaproxyRuntimeAcmeHandler = defineHandler({ response: AcmeStatusSchema })

export const putServicesHaproxyRuntimeAcmeHandler = defineHandler({
  query: z.object({ certificate: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
})

export const getServicesHaproxyRuntimeBackendsParentNameServersHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  response: RuntimeServersSchema,
})

export const postServicesHaproxyRuntimeBackendsParentNameServersHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  json: RuntimeAddServerSchema,
  response: RuntimeAddServerSchema,
})

export const getServicesHaproxyRuntimeBackendsParentNameServersNameHandler = defineHandler({
  param: z.object({
    parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
  }),
  response: RuntimeServerSchema,
})

export const putServicesHaproxyRuntimeBackendsParentNameServersNameHandler = defineHandler({
  param: z.object({
    parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
  }),
  json: RuntimeServerSchema,
  response: RuntimeServerSchema,
})

export const deleteServicesHaproxyRuntimeBackendsParentNameServersNameHandler = defineHandler({
  param: z.object({
    parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
  }),
})

export const getServicesHaproxyRuntimeInfoHandler = defineHandler({ response: ProcessInfoSchema })

export const getServicesHaproxyRuntimeMapsHandler = defineHandler({
  query: z.object({ include_unmanaged: z.stringbool().default(false).exactOptional() }),
  response: MapsSchema,
})

export const getServicesHaproxyRuntimeMapsNameHandler = defineHandler({
  param: z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  response: MapSchema,
})

export const putServicesHaproxyRuntimeMapsNameHandler = defineHandler({
  param: z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ force_sync: z.stringbool().default(false).exactOptional() }),
  json: MapEntriesSchema,
  response: MapEntriesSchema,
})

export const deleteServicesHaproxyRuntimeMapsNameHandler = defineHandler({
  param: z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    forceDelete: z.stringbool().exactOptional(),
    force_sync: z.stringbool().default(false).exactOptional(),
  }),
})

export const getServicesHaproxyRuntimeMapsParentNameEntriesHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  response: MapEntriesSchema,
})

export const putServicesHaproxyRuntimeMapsParentNameEntriesHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ force_sync: z.stringbool().default(false).exactOptional() }),
  json: MapEntriesSchema,
  response: MapEntriesSchema,
})

export const postServicesHaproxyRuntimeMapsParentNameEntriesHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ force_sync: z.stringbool().default(false).exactOptional() }),
  json: MapEntrySchema,
  response: MapEntrySchema,
})

export const getServicesHaproxyRuntimeMapsParentNameEntriesIdHandler = defineHandler({
  param: z.object({
    parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    id: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
  }),
  response: MapEntrySchema,
})

export const putServicesHaproxyRuntimeMapsParentNameEntriesIdHandler = defineHandler({
  param: z.object({
    parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    id: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
  }),
  query: z.object({ force_sync: z.stringbool().default(false).exactOptional() }),
  json: z.object({ value: z.string().meta({ description: 'Map value' }) }),
  response: MapEntrySchema,
})

export const deleteServicesHaproxyRuntimeMapsParentNameEntriesIdHandler = defineHandler({
  param: z.object({
    parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    id: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
  }),
  query: z.object({ force_sync: z.stringbool().default(false).exactOptional() }),
})

export const getServicesHaproxyRuntimeSslCaFilesHandler = defineHandler({
  response: SslCaFilesSchema,
})

export const postServicesHaproxyRuntimeSslCaFilesHandler = defineHandler({
  form: z.object({ file_upload: z.file().meta({ description: 'CA certificate file' }) }),
})

export const getServicesHaproxyRuntimeSslCaFilesNameHandler = defineHandler({
  param: z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  response: SslCaFileSchema,
})

export const putServicesHaproxyRuntimeSslCaFilesNameHandler = defineHandler({
  param: z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  form: z.object({ file_upload: z.file() }),
})

export const deleteServicesHaproxyRuntimeSslCaFilesNameHandler = defineHandler({
  param: z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
})

export const postServicesHaproxyRuntimeSslCaFilesNameEntriesHandler = defineHandler({
  param: z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  form: z.object({ file_upload: z.file().meta({ description: 'Payload of the cert entry' }) }),
  response: SslCertificateSchema,
})

export const getServicesHaproxyRuntimeSslCaFilesNameEntriesIndexHandler = defineHandler({
  param: z.object({
    name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0),
    ),
  }),
  response: SslCertificateSchema,
})

export const getServicesHaproxyRuntimeSslCertsHandler = defineHandler({
  response: SslCertificatesSchema,
})

export const postServicesHaproxyRuntimeSslCertsHandler = defineHandler({
  form: z.object({ file_upload: z.file().meta({ description: 'Certificate file' }) }),
})

export const getServicesHaproxyRuntimeSslCertsNameHandler = defineHandler({
  param: z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  response: SslCertificateSchema,
})

export const putServicesHaproxyRuntimeSslCertsNameHandler = defineHandler({
  param: z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  form: z.object({ file_upload: z.file() }),
})

export const deleteServicesHaproxyRuntimeSslCertsNameHandler = defineHandler({
  param: z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
})

export const getServicesHaproxyRuntimeSslCrlFilesHandler = defineHandler({
  response: SslCrlsSchema,
})

export const postServicesHaproxyRuntimeSslCrlFilesHandler = defineHandler({
  form: z.object({ file_upload: z.file().meta({ description: 'CRL file' }) }),
})

export const getServicesHaproxyRuntimeSslCrlFilesNameHandler = defineHandler({
  param: z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    index: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .nullable(),
      )
      .exactOptional(),
  }),
  response: SslCrlEntriesSchema,
})

export const putServicesHaproxyRuntimeSslCrlFilesNameHandler = defineHandler({
  param: z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  form: z.object({ file_upload: z.file().meta({ description: 'CRL file contents' }) }),
})

export const deleteServicesHaproxyRuntimeSslCrlFilesNameHandler = defineHandler({
  param: z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
})

export const getServicesHaproxyRuntimeSslCrtListsHandler = defineHandler({
  response: SslCrtListsSchema,
})

export const getServicesHaproxyRuntimeSslCrtListsEntriesHandler = defineHandler({
  query: z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  response: SslCrtListEntriesSchema,
})

export const postServicesHaproxyRuntimeSslCrtListsEntriesHandler = defineHandler({
  query: z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  json: SslCrtListEntrySchema,
})

export const deleteServicesHaproxyRuntimeSslCrtListsEntriesHandler = defineHandler({
  query: z.object({
    name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    cert_file: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    line_number: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .nullable(),
      )
      .exactOptional(),
  }),
})

export const getServicesHaproxyRuntimeStickTablesHandler = defineHandler({
  response: StickTablesSchema,
})

export const getServicesHaproxyRuntimeStickTablesNameHandler = defineHandler({
  param: z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  response: StickTableSchema,
})

export const getServicesHaproxyRuntimeStickTablesParentNameEntriesHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    filter: z
      .string()
      .regex(/^[^\r\n;#]+$/)
      .exactOptional(),
    key: z
      .string()
      .regex(/^[^\r\n;#]+$/)
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: StickTableEntriesSchema,
})

export const postServicesHaproxyRuntimeStickTablesParentNameEntriesHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  json: z.object({ data_type: StickTableEntrySchema, key: z.string().regex(/^[^\r\n;#]+$/) }),
})

export const getServicesHaproxySitesHandler = defineHandler({
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: SitesSchema,
})

export const postServicesHaproxySitesHandler = defineHandler({
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: SiteSchema,
  response: SiteSchema,
})

export const getServicesHaproxySitesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: SiteSchema,
})

export const putServicesHaproxySitesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  json: SiteSchema,
  response: SiteSchema,
})

export const deleteServicesHaproxySitesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
})

export const getServicesHaproxySpoeHandler = defineHandler({ response: EndpointsSchema })

export const getServicesHaproxySpoeParentNameVersionHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: z.int(),
})

export const getServicesHaproxySpoeSpoeFilesHandler = defineHandler({ response: SpoeFilesSchema })

export const postServicesHaproxySpoeSpoeFilesHandler = defineHandler({
  form: z.object({
    file_upload: z.file().meta({ description: 'The spoe file to upload' }).exactOptional(),
  }),
  response: z.string(),
})

export const getServicesHaproxySpoeSpoeFilesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: z.object({ data: z.string().exactOptional() }),
})

export const deleteServicesHaproxySpoeSpoeFilesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
})

export const getServicesHaproxySpoeSpoeFilesParentNameScopesHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: SpoeScopesSchema,
})

export const postServicesHaproxySpoeSpoeFilesParentNameScopesHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  json: SpoeScopeSchema,
  response: SpoeScopeSchema,
})

export const getServicesHaproxySpoeSpoeFilesParentNameScopesNameHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/), name: z.string() }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: SpoeScopeSchema,
})

export const deleteServicesHaproxySpoeSpoeFilesParentNameScopesNameHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/), name: z.string() }),
  query: z.object({
    transaction_id: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameAgentsHandler = defineHandler({
  param: z.object({
    parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    scope_name: z.string(),
  }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: SpoeAgentsSchema,
})

export const postServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameAgentsHandler = defineHandler(
  {
    param: z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      scope_name: z.string(),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
    json: SpoeAgentSchema,
    response: SpoeAgentSchema,
  },
)

export const getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameAgentsNameHandler =
  defineHandler({
    param: z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      scope_name: z.string(),
      name: z.string(),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: SpoeAgentSchema,
  })

export const putServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameAgentsNameHandler =
  defineHandler({
    param: z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      scope_name: z.string(),
      name: z.string(),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
    json: SpoeAgentSchema,
    response: SpoeAgentSchema,
  })

export const deleteServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameAgentsNameHandler =
  defineHandler({
    param: z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      scope_name: z.string(),
      name: z.string(),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  })

export const getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameGroupsHandler = defineHandler({
  param: z.object({
    parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
    scope_name: z.string(),
  }),
  query: z.object({ transaction_id: z.string().exactOptional() }),
  response: SpoeGroupsSchema,
})

export const postServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameGroupsHandler = defineHandler(
  {
    param: z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      scope_name: z.string(),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
    json: SpoeGroupSchema,
    response: SpoeGroupSchema,
  },
)

export const getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameGroupsNameHandler =
  defineHandler({
    param: z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      scope_name: z.string(),
      name: z.string(),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: SpoeGroupSchema,
  })

export const putServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameGroupsNameHandler =
  defineHandler({
    param: z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      scope_name: z.string(),
      name: z.string(),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
    json: SpoeGroupSchema,
    response: SpoeGroupSchema,
  })

export const deleteServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameGroupsNameHandler =
  defineHandler({
    param: z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      scope_name: z.string(),
      name: z.string(),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  })

export const getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameMessagesHandler =
  defineHandler({
    param: z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      scope_name: z.string(),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: SpoeMessagesSchema,
  })

export const postServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameMessagesHandler =
  defineHandler({
    param: z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      scope_name: z.string(),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
    json: SpoeMessageSchema,
    response: SpoeMessageSchema,
  })

export const getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameMessagesNameHandler =
  defineHandler({
    param: z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      scope_name: z.string(),
      name: z.string(),
    }),
    query: z.object({ transaction_id: z.string().exactOptional() }),
    response: SpoeMessageSchema,
  })

export const putServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameMessagesNameHandler =
  defineHandler({
    param: z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      scope_name: z.string(),
      name: z.string(),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
    json: SpoeMessageSchema,
    response: SpoeMessageSchema,
  })

export const deleteServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameMessagesNameHandler =
  defineHandler({
    param: z.object({
      parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      scope_name: z.string(),
      name: z.string(),
    }),
    query: z.object({
      transaction_id: z.string().exactOptional(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  })

export const getServicesHaproxySpoeSpoeFilesParentNameTransactionsHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({ status: z.enum(['failed', 'in_progress']).exactOptional() }),
  response: SpoeTransactionsSchema,
})

export const postServicesHaproxySpoeSpoeFilesParentNameTransactionsHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
  query: z.object({
    version: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: SpoeTransactionSchema,
})

export const getServicesHaproxySpoeSpoeFilesParentNameTransactionsIdHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/), id: z.string() }),
  response: SpoeTransactionSchema,
})

export const putServicesHaproxySpoeSpoeFilesParentNameTransactionsIdHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/), id: z.string() }),
  query: z.object({ force_reload: z.stringbool().default(false).exactOptional() }),
  response: SpoeTransactionSchema,
})

export const deleteServicesHaproxySpoeSpoeFilesParentNameTransactionsIdHandler = defineHandler({
  param: z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/), id: z.string() }),
})

export const getServicesHaproxyStatsHandler = defineHandler({ response: EndpointsSchema })

export const getServicesHaproxyStatsNativeHandler = defineHandler({
  query: z.object({
    type: z.enum(['frontend', 'backend', 'server']).exactOptional(),
    name: z.string().exactOptional(),
    parent: z.string().exactOptional(),
  }),
  response: NativeStatsSchema,
})

export const getServicesHaproxyStorageHandler = defineHandler({ response: EndpointsSchema })

export const getServicesHaproxyStorageGeneralHandler = defineHandler({
  response: GeneralFilesSchema,
})

export const postServicesHaproxyStorageGeneralHandler = defineHandler({
  form: z.object({
    file_upload: z.file().meta({ description: 'General use file content' }).exactOptional(),
  }),
  response: GeneralFileSchema,
})

export const getServicesHaproxyStorageGeneralNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
})

export const putServicesHaproxyStorageGeneralNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    skip_reload: z.stringbool().default(false).exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  form: z.object({
    file_upload: z.file().meta({ description: 'General use file content' }).exactOptional(),
  }),
})

export const deleteServicesHaproxyStorageGeneralNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
})

export const getServicesHaproxyStorageMapsHandler = defineHandler({ response: MapsSchema })

export const postServicesHaproxyStorageMapsHandler = defineHandler({
  form: z.object({
    file_upload: z.file().meta({ description: 'The map file contents' }).exactOptional(),
  }),
  response: MapSchema,
})

export const getServicesHaproxyStorageMapsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
})

export const putServicesHaproxyStorageMapsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    skip_reload: z.stringbool().default(false).exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
})

export const deleteServicesHaproxyStorageMapsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
})

export const getServicesHaproxyStorageSslCertificatesHandler = defineHandler({
  response: SslCertificatesSchema,
})

export const postServicesHaproxyStorageSslCertificatesHandler = defineHandler({
  query: z.object({
    skip_reload: z.stringbool().default(false).exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  form: z.object({
    file_upload: z.file().meta({ description: 'The SSL certificate to upload' }).exactOptional(),
  }),
  response: SslCertificateSchema,
})

export const getServicesHaproxyStorageSslCertificatesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: SslCertificateSchema,
})

export const putServicesHaproxyStorageSslCertificatesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    skip_reload: z.stringbool().default(false).exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  response: SslCertificateSchema,
})

export const deleteServicesHaproxyStorageSslCertificatesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    skip_reload: z.stringbool().default(false).exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
})

export const getServicesHaproxyStorageSslCrtListsHandler = defineHandler({
  response: SslCrtListFilesSchema,
})

export const postServicesHaproxyStorageSslCrtListsHandler = defineHandler({
  query: z.object({ force_reload: z.stringbool().default(false).exactOptional() }),
  form: z.object({
    file_upload: z.file().meta({ description: 'The certificate list to upload' }).exactOptional(),
  }),
  response: SslCrtListFileSchema,
})

export const getServicesHaproxyStorageSslCrtListsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
})

export const putServicesHaproxyStorageSslCrtListsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    skip_reload: z.stringbool().default(false).exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
  response: SslCrtListFileSchema,
})

export const deleteServicesHaproxyStorageSslCrtListsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    skip_reload: z.stringbool().default(false).exactOptional(),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
})

export const getServicesHaproxyStorageSslCrtListsNameEntriesHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: SslCrtListEntriesSchema,
})

export const postServicesHaproxyStorageSslCrtListsNameEntriesHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({ force_reload: z.stringbool().default(false).exactOptional() }),
  json: SslCrtListEntrySchema,
  response: SslCrtListEntrySchema,
})

export const deleteServicesHaproxyStorageSslCrtListsNameEntriesHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    certificate: z.string(),
    line_number: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0),
    ),
    force_reload: z.stringbool().default(false).exactOptional(),
  }),
})

export const getServicesHaproxyTransactionsHandler = defineHandler({
  query: z.object({ status: z.enum(['failed', 'in_progress']).exactOptional() }),
  response: TransactionsSchema,
})

export const postServicesHaproxyTransactionsHandler = defineHandler({
  query: z.object({
    version: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: TransactionSchema,
})

export const getServicesHaproxyTransactionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: TransactionSchema,
})

export const putServicesHaproxyTransactionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ force_reload: z.stringbool().default(false).exactOptional() }),
  response: TransactionSchema,
})

export const deleteServicesHaproxyTransactionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getSpecificationHandler = defineHandler({ response: z.object({}) })

export const getSpecificationOpenapiv3Handler = defineHandler({ response: z.object({}) })
