import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AclSchema = type({
  acl_name: type('string').and(/^[^\s]+$/),
  criterion: type('string').and(/^[^\s]+$/),
  'metadata?': type({ '[string]': type({}) }),
  'value?': 'string',
  '+': 'reject',
})
  .describe(
    'The use of Access Control Lists (ACL) provides a flexible solution to perform\ncontent switching and generally to take decisions based on content extracted\nfrom the request, the response or any environmental status.\n',
  )
  .configure({ ref: 'acl' })

export type Acl = typeof AclSchema.infer

export const AclFileSchema = type({
  'description?': 'string',
  'id?': 'string',
  'storage_name?': 'string',
})
  .describe('ACL File')
  .configure({ ref: 'acl_file' })

export type AclFile = typeof AclFileSchema.infer

export const AclFileEntrySchema = type({ 'id?': 'string', 'value?': 'string' })
  .describe('One ACL File Entry')
  .configure({ ref: 'acl_file_entry' })

export type AclFileEntry = typeof AclFileEntrySchema.infer

export const AclFilesSchema = type(AclFileSchema)
  .array()
  .describe('Array of runtime acl files')
  .configure({ ref: 'acl_files' })

export type AclFiles = typeof AclFilesSchema.infer

export const AclFilesEntriesSchema = type(AclFileEntrySchema)
  .array()
  .describe('Array of entries of one runtime acl file')
  .configure({ ref: 'acl_files_entries' })

export type AclFilesEntries = typeof AclFilesEntriesSchema.infer

export const AclsSchema = type(AclSchema)
  .array()
  .describe('HAProxy ACL lines array (corresponds to acl directives)')
  .configure({ ref: 'acls' })

export type Acls = typeof AclsSchema.infer

export const AcmeCertificateStatusSchema = type({
  'acme_section?': type('string').describe('ACME section which generated the certificate.'),
  'certificate?': type('string').describe('Certificate name'),
  'expiries_in?': type('string').describe('Duration until certificate expiry.'),
  'expiry_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Certificate expiration date.'),
  'renewal_in?': type('string').describe('Duration until the next planned renewal.'),
  'scheduled_renewal?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Planned date for certificate renewal.'),
  'state?': type('string').describe('State of the ACME task, either "Running" or "Scheduled".'),
})
  .describe('Status of a single ACME certificate from runtime.')
  .configure({ ref: 'acme_certificate_status' })

export type AcmeCertificateStatus = typeof AcmeCertificateStatusSchema.infer

export const AcmeProviderSchema = type({
  'account_key?': type('string').describe('Path where the the ACME account key is stored'),
  'acme_provider?': type('string').describe('DNS provider for the dns-01 challenge'),
  'acme_vars?': type({ '[string]': 'string' }).describe(
    'List of variables passed to the dns-01 provider (typically API keys)',
  ),
  'bits?': type('number.integer | null').describe(
    'Number of bits used when generating an RSA certificate. Ignored when keytype is ECDSA (curves is used instead).',
  ),
  'challenge?': type("'http-01' | 'dns-01' | 'dns-persist-01'").describe('ACME challenge type.'),
  'challenge_ready?': type(type("'cli' | 'dns' | 'none'").array())
    .and(type('1 <= unknown[] <= 2'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'How to wait for the DNS propagation: either wait for a CLI event on\nthe runtime socket (useful with dataplaneapi), or let HAProxy query\nthe DNS TXT record by itself using the default resolvers, or both,\nor none at all.\n',
    ),
  'contact?': type('string').describe('Contact email for the ACME account'),
  'curves?': type('string').describe('Curves used with the ECDSA key type'),
  directory: type('string')
    .and(/^https:\/\/[^\s]+$/)
    .describe(
      "URL to the ACME provider's directory. For example:\nhttps://acme-staging-v02.api.letsencrypt.org/directory\n",
    ),
  'dns_delay?': type('number.integer | null').describe(
    'Delay before the first DNS resolution attempt and between retries.',
  ),
  'dns_timeout?': type('number.integer | null').describe(
    "Timeout before DNS propagation check fails when using 'dns' in 'challenge_ready'.",
  ),
  'eab_key_id?': type('string').describe('Path where the EAB key id is stored'),
  'eab_mac_alg?': type("'HS256' | 'HS384' | 'HS512'").describe(
    'MAC algorithm used for EAB signing',
  ),
  'eab_mac_key?': type('string').describe('Path where the EAB MAC key is stored'),
  'keytype?': type("'RSA' | 'ECDSA'").describe('Type of key to generate'),
  'map?': type('string').describe(
    'The map which will be used to store the ACME token (key) and thumbprint',
  ),
  'metadata?': type({ '[string]': type({}) }),
  name: type('string').describe("ACME provider's name"),
  'profile?': type('string').describe(
    "Request a specific certificate profile from the CA by including a 'profile'\nfield in the newOrder request (draft-ietf-acme-profiles). Profile names\nare CA-specific short identifiers (e.g. 'classic', 'shortlived').\n",
  ),
  'reuse_key?': type("'enabled' | 'disabled'").describe(
    'Try to reuse the private key instead of generating a new one.',
  ),
  '+': 'reject',
})
  .describe('Define an ACME provider to generate certificates automatically')
  .configure({ ref: 'acme_provider' })

export type AcmeProvider = typeof AcmeProviderSchema.infer

export const AcmeProvidersSchema = type(AcmeProviderSchema)
  .array()
  .describe('List of ACME sections.')
  .configure({ ref: 'acme_providers' })

export type AcmeProviders = typeof AcmeProvidersSchema.infer

export const AcmeStatusSchema = type(AcmeCertificateStatusSchema)
  .array()
  .describe('Status of all the ACME certificates from runtime.')
  .configure({ ref: 'acme_status' })

export type AcmeStatus = typeof AcmeStatusSchema.infer

export const AwsFiltersSchema = type({
  key: type('string').describe(
    'Key to use as filter, using the format specified at https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-instances.html#options',
  ),
  value: type('string').describe('Value of the filter to use'),
}).configure({ ref: 'awsFilters' })

export type AwsFilters = typeof AwsFiltersSchema.infer

export const AwsRegionSchema = type({
  'access_key_id?': type('string').describe('AWS Access Key ID.'),
  'allowlist?': type(AwsFiltersSchema)
    .array()
    .describe('Specify the AWS filters used to filter the EC2 instances to add'),
  'denylist?': type(AwsFiltersSchema)
    .array()
    .describe('Specify the AWS filters used to filter the EC2 instances to ignore'),
  'description?': 'string',
  enabled: 'boolean',
  'id?': type(type('string').and(/^[^\s]+$/))
    .or('null')
    .describe('Auto generated ID.'),
  ipv4_address: type("'private' | 'public'").describe(
    'Select which IPv4 address the Service Discovery has to use for the backend server entry',
  ),
  name: 'string',
  region: 'string',
  retry_timeout: type('number.integer >= 1').describe(
    'Duration in seconds in-between data pulling requests to the AWS region',
  ),
  'secret_access_key?': type('string').describe('AWS Secret Access Key.'),
  'server_slots_base?': 'number.integer',
  'server_slots_growth_increment?': 'number.integer',
  'server_slots_growth_type?': "'linear' | 'exponential'",
})
  .describe('AWS region configuration')
  .configure({ ref: 'awsRegion' })

export type AwsRegion = typeof AwsRegionSchema.infer

export const AwsRegionsSchema = type(AwsRegionSchema)
  .array()
  .describe('AWS regions array')
  .configure({ ref: 'awsRegions' })

export type AwsRegions = typeof AwsRegionsSchema.infer

export const BalanceSchema = type({
  algorithm:
    "'first' | 'hash' | 'hdr' | 'leastconn' | 'random' | 'rdp-cookie' | 'roundrobin' | 'source' | 'static-rr' | 'uri' | 'url_param'",
  'hash_expression?': 'string',
  'hdr_name?': 'string',
  'hdr_use_domain_only?': 'boolean',
  'random_draws?': 'number.integer',
  'rdp_cookie_name?': type('string').and(/^[^\s]+$/),
  'uri_depth?': 'number.integer',
  'uri_len?': 'number.integer',
  'uri_path_only?': 'boolean',
  'uri_whole?': 'boolean',
  'url_param?': type('string').and(/^[^\s]+$/),
  'url_param_check_post?': 'number.integer',
  'url_param_max_wait?': 'number.integer',
}).configure({ ref: 'balance' })

export type Balance = typeof BalanceSchema.infer

export const CompressionSchema = type({
  'algo-req?': "'identity' | 'gzip' | 'deflate' | 'raw-deflate'",
  'algorithms?': type("'identity' | 'gzip' | 'deflate' | 'raw-deflate'").array(),
  'algos-res?': type("'identity' | 'gzip' | 'deflate' | 'raw-deflate'").array(),
  'direction?': "'request' | 'response' | 'both'",
  'minsize_req?': 'number.integer',
  'minsize_res?': 'number.integer',
  'offload?': 'boolean',
  'types?': 'string[]',
  'types-req?': 'string[]',
  'types-res?': 'string[]',
}).configure({ ref: 'compression' })

export type Compression = typeof CompressionSchema.infer

export const CookieSchema = type({
  'attr?': type(type({ 'value?': type('string').and(/^[^\s]+$/) })).array(),
  'domain?': type(type({ 'value?': type('string').and(/^[^\s]+$/) })).array(),
  'dynamic?': 'boolean',
  'httponly?': 'boolean',
  'indirect?': 'boolean',
  'maxidle?': 'number.integer',
  'maxlife?': 'number.integer',
  name: type('string').and(/^[^\s]+$/),
  'nocache?': 'boolean',
  'postonly?': 'boolean',
  'preserve?': 'boolean',
  'secure?': 'boolean',
  'type?': "'rewrite' | 'insert' | 'prefix'",
}).configure({ ref: 'cookie' })

export type Cookie = typeof CookieSchema.infer

export const ServerParamsSchema = type({
  'agent-addr?': type('string').and(/^[^\s]+$/),
  'agent-check?': "'enabled' | 'disabled'",
  'agent-inter?': 'number.integer >= 0 | null',
  'agent-port?': 'number.integer >= 1 & number.integer <= 65535 | null',
  'agent-send?': 'string',
  'allow_0rtt?': 'boolean',
  'alpn?': type('string').and(/^[^\s]+$/),
  'backup?': "'enabled' | 'disabled'",
  'cc?': 'string',
  'check?': "'enabled' | 'disabled'",
  'check-pool-conn-name?': type('string').and(/^[^\s]+$/),
  'check-reuse-pool?': "'enabled' | 'disabled'",
  'check-send-proxy?': "'enabled' | 'disabled'",
  'check-sni?': type('string').and(/^[^\s]+$/),
  'check-ssl?': "'enabled' | 'disabled'",
  'check_alpn?': type('string').and(/^[^\s]+$/),
  'check_proto?': type('string').and(/^[^\s]+$/),
  'check_sni_auto?': "'enabled' | 'disabled'",
  'check_via_socks4?': "'enabled' | 'disabled'",
  'ciphers?': 'string',
  'ciphersuites?': 'string',
  'client_sigalgs?': 'string',
  'cookie?': type('string').and(/^[^\s]+$/),
  'crl_file?': 'string',
  'curves?': 'string',
  'downinter?': 'number.integer >= 0 | null',
  'error_limit?': 'number.integer',
  'fall?': 'number.integer | null',
  'fastinter?': 'number.integer >= 0 | null',
  'force_sslv3?': type("'enabled' | 'disabled'").describe(
    'This field is deprecated in favor of sslv3, and will be removed in a future release',
  ),
  'force_tlsv10?': type("'enabled' | 'disabled'").describe(
    'This field is deprecated in favor of tlsv10, and will be removed in a future release',
  ),
  'force_tlsv11?': type("'enabled' | 'disabled'").describe(
    'This field is deprecated in favor of tlsv11, and will be removed in a future release',
  ),
  'force_tlsv12?': type("'enabled' | 'disabled'").describe(
    'This field is deprecated in favor of tlsv12, and will be removed in a future release',
  ),
  'force_tlsv13?': type("'enabled' | 'disabled'").describe(
    'This field is deprecated in favor of tlsv13, and will be removed in a future release',
  ),
  'guid?': type('string').and(/^[A-Za-z0-9-_.:]+$/),
  'hash_key?': type('string').and(/^[^\s]+$/),
  'health_check_address?': type('string').and(/^[^\s]+$/),
  'health_check_port?': 'number.integer >= 1 & number.integer <= 65535 | null',
  'http_hardening?': type('string')
    .and(/^[^\s]+$/)
    .describe(
      'Name of the http-hardening profile applied to traffic exchanged with this server,\nor "auto" to use no explicit profile.\n',
    ),
  'idle_ping?': 'number.integer >= 0 | null',
  'init-addr?': type(type('string').and(/^[^\s]+$/)).or('null'),
  'init-state?': "'fully-up' | 'up' | 'down' | 'fully-down'",
  'inter?': 'number.integer >= 0 | null',
  'ktls?': "'on' | 'off'",
  'log-bufsize?': 'number.integer | null',
  'log_proto?': "'legacy' | 'octet-count'",
  'maintenance?': "'enabled' | 'disabled'",
  'max_reuse?': 'number.integer | null',
  'maxconn?': 'number.integer | null',
  'maxqueue?': 'number.integer | null',
  'minconn?': 'number.integer | null',
  'namespace?': 'string',
  'no_sslv3?': type("'enabled' | 'disabled'").describe(
    'This field is deprecated in favor of sslv3, and will be removed in a future release',
  ),
  'no_tlsv10?': type("'enabled' | 'disabled'").describe(
    'This field is deprecated in favor of tlsv10, and will be removed in a future release',
  ),
  'no_tlsv11?': type("'enabled' | 'disabled'").describe(
    'This field is deprecated in favor of tlsv11, and will be removed in a future release',
  ),
  'no_tlsv12?': type("'enabled' | 'disabled'").describe(
    'This field is deprecated in favor of tlsv12, and will be removed in a future release',
  ),
  'no_tlsv13?': type("'enabled' | 'disabled'").describe(
    'This field is deprecated in favor of force_tlsv13, and will be removed in a future release',
  ),
  'no_verifyhost?': "'enabled' | 'disabled'",
  'npn?': 'string',
  'observe?': "'layer4' | 'layer7'",
  'on-error?': "'fastinter' | 'fail-check' | 'sudden-death' | 'mark-down'",
  'on-marked-down?': "'shutdown-sessions'",
  'on-marked-up?': "'shutdown-backup-sessions'",
  'pha?': type("'enabled' | 'disabled'").describe(
    'TLS post-handshake authentication toward the backend. Omitted means unspecified;\nenabled emits "pha", disabled emits "no-pha".\n',
  ),
  'pool_conn_name?': type('string').and(/^[^\s]+$/),
  'pool_low_conn?': 'number.integer | null',
  'pool_max_conn?': 'number.integer | null',
  'pool_purge_delay?': 'number.integer >= 0 | null',
  'proto?': type('string').and(/^[^\s]+$/),
  'proxy-v2-options?': type(
    "'authority' | 'cert-cn' | 'cert-key' | 'cert-sig' | 'crc32c' | 'ssl' | 'ssl-cipher' | 'unique-id'",
  ).array(),
  'quic-cc-algo?': "'cubic' | 'newreno' | 'bbr' | 'nocc'",
  'quic_cc_algo_max_window?': 'number.integer >= 10 & number.integer <= 4194304 | null',
  'redir?': 'string',
  'renegotiate?': type("'enabled' | 'disabled'").describe(
    'Toggles the secure renegotiation mechanism for an SSL backend.',
  ),
  'resolve-net?': type('string').and(/^([A-Za-z0-9.:\/]+)(,[A-Za-z0-9.:\/]+)*$/),
  'resolve-prefer?': "'ipv4' | 'ipv6'",
  'resolve_opts?': type('string').and(
    /^(allow-dup-ip|ignore-weight|prevent-dup-ip)(,(allow-dup-ip|ignore-weight|prevent-dup-ip))*$/,
  ),
  'resolvers?': type('string').and(/^[^\s]+$/),
  'rise?': 'number.integer | null',
  'send-proxy?': "'enabled' | 'disabled'",
  'send-proxy-v2?': "'enabled' | 'disabled'",
  'send_proxy_v2_ssl?': "'enabled' | 'disabled'",
  'send_proxy_v2_ssl_cn?': "'enabled' | 'disabled'",
  'set-proxy-v2-tlv-fmt?': type({ id: 'string', value: 'string' }),
  'shard?': 'number.integer',
  'sigalgs?': 'string',
  'slowstart?': 'number.integer >= 0 | null',
  'sni?': type('string').and(/^[^\s]+$/),
  'sni_auto?': "'enabled' | 'disabled'",
  'socks4?': type('string').and(/^[^\s]+$/),
  'source?': 'string',
  'ssl?': "'enabled' | 'disabled'",
  'ssl_cafile?': type('string').and(/^[^\s]+$/),
  'ssl_certificate?': type('string').and(/^[^\s]+$/),
  'ssl_max_ver?': "'SSLv3' | 'TLSv1.0' | 'TLSv1.1' | 'TLSv1.2' | 'TLSv1.3'",
  'ssl_min_ver?': "'SSLv3' | 'TLSv1.0' | 'TLSv1.1' | 'TLSv1.2' | 'TLSv1.3'",
  'ssl_reuse?': "'enabled' | 'disabled'",
  'sslv3?': "'enabled' | 'disabled'",
  'stick?': "'enabled' | 'disabled'",
  'strict-maxconn?': 'boolean',
  'tcp_md5sig?': type('string').and(/^[^\s]+$/),
  'tcp_ut?': 'number.integer >= 0 | null',
  'tfo?': "'enabled' | 'disabled'",
  'tls_tickets?': "'enabled' | 'disabled'",
  'tlsv10?': "'enabled' | 'disabled'",
  'tlsv11?': "'enabled' | 'disabled'",
  'tlsv12?': "'enabled' | 'disabled'",
  'tlsv13?': "'enabled' | 'disabled'",
  'track?': 'string',
  'verify?': "'none' | 'required'",
  'verifyhost?': 'string',
  'weight?': 'number.integer | null',
  'ws?': "'auto' | 'h1' | 'h2'",
}).configure({ ref: 'server_params' })

export type ServerParams = typeof ServerParamsSchema.infer

export const DefaultServerSchema = ServerParamsSchema

export type DefaultServer = typeof DefaultServerSchema.infer

export const EmailAlertSchema = type({
  from: type('string').and(/^\S+@\S+$/),
  'level?': "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug'",
  mailers: 'string',
  'metadata?': type({ '[string]': type({}) }),
  'myhostname?': 'string',
  to: type('string').and(/^\S+@\S+$/),
})
  .describe('Send emails for important log messages.')
  .configure({ ref: 'email_alert' })

export type EmailAlert = typeof EmailAlertSchema.infer

export const ErrorfileSchema = type({
  'code?': type.enumerated(
    200,
    400,
    401,
    403,
    404,
    405,
    407,
    408,
    410,
    413,
    425,
    429,
    500,
    501,
    502,
    503,
    504,
  ),
  'file?': 'string',
}).configure({ ref: 'errorfile' })

export type Errorfile = typeof ErrorfileSchema.infer

export const ErrorfilesSchema = type({
  'codes?': type(
    type.enumerated(
      200,
      400,
      401,
      403,
      404,
      405,
      407,
      408,
      410,
      413,
      425,
      429,
      500,
      501,
      502,
      503,
      504,
    ),
  ).array(),
  'metadata?': type({ '[string]': type({}) }),
  'name?': 'string',
}).configure({ ref: 'errorfiles' })

export type Errorfiles = typeof ErrorfilesSchema.infer

export const ErrorlocSchema = type({
  code: type.enumerated(
    200,
    400,
    401,
    403,
    404,
    405,
    407,
    408,
    410,
    413,
    425,
    429,
    500,
    501,
    502,
    503,
    504,
  ),
  'metadata?': type({ '[string]': type({}) }),
  url: 'string',
}).configure({ ref: 'errorloc' })

export type Errorloc = typeof ErrorlocSchema.infer

export const ForwardedSchema = type({
  'by?': type('boolean').describe('Adds the by parameter using the local address.'),
  'by_expr?': type('string').describe(
    'Adds the by parameter using the specified log-format expression.',
  ),
  'by_port?': type('boolean').describe('Adds the by parameter port using the local port.'),
  'by_port_expr?': type('string').describe(
    'Adds the by parameter port using the specified log-format expression.',
  ),
  enabled: type("'enabled' | 'disabled'").describe(
    'Enables or disables insertion of the HTTP Forwarded header field.',
  ),
  'for?': type('boolean').describe('Adds the for parameter using the client address.'),
  'for_expr?': type('string').describe(
    'Adds the for parameter using the specified log-format expression.',
  ),
  'for_port?': type('boolean').describe('Adds the for parameter port using the client port.'),
  'for_port_expr?': type('string').describe(
    'Adds the for parameter port using the specified log-format expression.',
  ),
  'host?': type('boolean').describe('Adds the host parameter using the request authority.'),
  'host_expr?': type('string').describe(
    'Adds the host parameter using the specified log-format expression.',
  ),
  'proto?': type('boolean').describe(
    'Adds the proto parameter using the incoming request protocol.',
  ),
})
  .describe('Controls insertion of the HTTP Forwarded header field.')
  .configure({ ref: 'forwarded' })

export type Forwarded = typeof ForwardedSchema.infer

export const ForwardforSchema = type({
  enabled: "'enabled'",
  'except?': type('string').and(/^[^\s]+$/),
  'header?': type('string').and(/^[^\s]+$/),
  'ifnone?': 'boolean',
}).configure({ ref: 'forwardfor' })

export type Forwardfor = typeof ForwardforSchema.infer

export const HashTypeSchema = type({
  'function?': "'sdbm' | 'djb2' | 'wt6' | 'crc32' | 'none'",
  'method?': "'map-based' | 'consistent'",
  'modifier?': "'avalanche'",
}).configure({ ref: 'hash_type' })

export type HashType = typeof HashTypeSchema.infer

export const HttpchkParamsSchema = type({
  'host?': 'string',
  'method?':
    "'HEAD' | 'PUT' | 'POST' | 'GET' | 'TRACE' | 'PATCH' | 'DELETE' | 'CONNECT' | 'OPTIONS'",
  'uri?': type('string').and(/^[^ ]*$/),
  'version?': 'string',
}).configure({ ref: 'httpchk_params' })

export type HttpchkParams = typeof HttpchkParamsSchema.infer

export const MysqlCheckParamsSchema = type({
  'client_version?': "'pre-41' | 'post-41'",
  'username?': 'string',
}).configure({ ref: 'mysql_check_params' })

export type MysqlCheckParams = typeof MysqlCheckParamsSchema.infer

export const OriginaltoSchema = type({
  enabled: "'enabled'",
  'except?': type('string').and(/^[^\s]+$/),
  'header?': type('string').and(/^[^\s]+$/),
}).configure({ ref: 'originalto' })

export type Originalto = typeof OriginaltoSchema.infer

export const PersistRuleSchema = type({
  'rdp_cookie_name?': type('string').and(/^[^\s]+$/),
  type: "'rdp-cookie'",
}).configure({ ref: 'persist_rule' })

export type PersistRule = typeof PersistRuleSchema.infer

export const PgsqlCheckParamsSchema = type({ 'username?': 'string' }).configure({
  ref: 'pgsql_check_params',
})

export type PgsqlCheckParams = typeof PgsqlCheckParamsSchema.infer

export const RedispatchSchema = type({
  enabled: "'enabled' | 'disabled'",
  'interval?': 'number.integer | null',
}).configure({ ref: 'redispatch' })

export type Redispatch = typeof RedispatchSchema.infer

export const SmtpchkParamsSchema = type({ 'domain?': 'string', 'hello?': 'string' }).configure({
  ref: 'smtpchk_params',
})

export type SmtpchkParams = typeof SmtpchkParamsSchema.infer

export const SourceSchema = type({
  address: 'string',
  'address_second?': 'string',
  'hdr?': 'string',
  'interface?': 'string',
  'occ?': 'string',
  'port?': 'number.integer >= 1 & number.integer <= 65535',
  'port_second?': 'number.integer >= 1 & number.integer <= 65535',
  'usesrc?': "'address' | 'client' | 'clientip' | 'hdr_ip'",
}).configure({ ref: 'source' })

export type Source = typeof SourceSchema.infer

export const StatsAuthSchema = type({ passwd: 'string', user: 'string' }).configure({
  ref: 'stats_auth',
})

export type StatsAuth = typeof StatsAuthSchema.infer

export const StatsHttpRequestSchema = type({
  'cond?': 'string',
  'cond_test?': 'string',
  'realm?': 'string',
  type: "'allow' | 'deny' | 'auth'",
}).configure({ ref: 'stats_http_request' })

export type StatsHttpRequest = typeof StatsHttpRequestSchema.infer

export const StatsOptionsSchema = type({
  'stats_admin?': 'boolean',
  'stats_admin_cond?': "'if' | 'unless'",
  'stats_admin_cond_test?': 'string',
  'stats_auths?': type(StatsAuthSchema).array(),
  'stats_enable?': 'boolean',
  'stats_hide_version?': 'boolean',
  'stats_http_requests?': type(StatsHttpRequestSchema).array(),
  'stats_maxconn?': 'number.integer >= 1',
  'stats_realm?': 'boolean',
  'stats_realm_realm?': 'string | null',
  'stats_refresh_delay?': 'number.integer >= 0 | null',
  'stats_show_desc?': 'string | null',
  'stats_show_legends?': 'boolean',
  'stats_show_modules?': 'boolean',
  'stats_show_node_name?': type(type('string').and(/^[^\s]+$/)).or('null'),
  'stats_show_version?': 'boolean',
  'stats_uri_prefix?': type('string').and(/^[^\s]+$/),
}).configure({ ref: 'stats_options' })

export type StatsOptions = typeof StatsOptionsSchema.infer

export const ConfigStickTableSchema = type({
  'expire?': 'number.integer >= 0 | null',
  'keylen?': 'number.integer | null',
  'metadata?': type({ '[string]': type({}) }),
  'nopurge?': 'boolean',
  'peers?': type('string').and(/^[^\s]+$/),
  'recv_only?': 'boolean',
  'size?': 'number.integer >= 0 | null',
  'srvkey?': "'addr' | 'name' | null",
  'store?': type('string').and(/^[^\s]+$/),
  'type?': "'ip' | 'ipv6' | 'integer' | 'string' | 'binary'",
  'write_to?': type(type('string').and(/^[^\s]+$/)).or('null'),
}).configure({ ref: 'config_stick_table' })

export type ConfigStickTable = typeof ConfigStickTableSchema.infer

export const UseSmallBuffersSchema = type({
  'check?': 'boolean',
  enabled: "'enabled' | 'disabled'",
  'l7_retries?': 'boolean',
  'queue?': 'boolean',
})
  .describe('Enables support for small buffers for the given categories.')
  .configure({ ref: 'use_small_buffers' })

export type UseSmallBuffers = typeof UseSmallBuffersSchema.infer

export const BackendBaseSchema = type({
  'abortonclose?': "'enabled' | 'disabled'",
  'accept_invalid_http_response?': "'enabled' | 'disabled'",
  'accept_unsafe_violations_in_http_response?': "'enabled' | 'disabled'",
  'adv_check?':
    "'httpchk' | 'ldap-check' | 'mysql-check' | 'pgsql-check' | 'redis-check' | 'smtpchk' | 'ssl-hello-chk' | 'tcp-check'",
  'allbackups?': "'enabled' | 'disabled'",
  'balance?': BalanceSchema,
  'check_timeout?': 'number.integer | null',
  'checkcache?': "'enabled' | 'disabled'",
  'compression?': CompressionSchema,
  'connect_timeout?': 'number.integer >= 0 | null',
  'cookie?': CookieSchema,
  'default_server?': DefaultServerSchema,
  'description?': 'string',
  'disabled?': 'boolean',
  'dynamic_cookie_key?': type('string').and(/^[^\s]+$/),
  'email_alert?': EmailAlertSchema,
  'enabled?': 'boolean',
  'error_files?': type(ErrorfileSchema).array(),
  'errorfiles_from_http_errors?': type(ErrorfilesSchema).array(),
  'errorloc302?': ErrorlocSchema,
  'errorloc303?': ErrorlocSchema,
  'external_check?': "'enabled' | 'disabled'",
  'external_check_command?': type('string').and(/^[^\s]+$/),
  'external_check_path?': type('string').and(/^[^\s]+$/),
  'force_persist?': type({ cond: "'if' | 'unless'", cond_test: 'string' }).describe(
    'This field is deprecated in favor of force_persist_list, and will be removed in a future release',
  ),
  'force_persist_list?': type(type({ cond: "'if' | 'unless'", cond_test: 'string' })).array(),
  'forwarded?': ForwardedSchema,
  'forwardfor?': ForwardforSchema,
  'from?': type('string').and(/^[A-Za-z0-9-_.:]+$/),
  'fullconn?': 'number.integer | null',
  'guid?': type('string').and(/^[A-Za-z0-9-_.:]+$/),
  'h1_case_adjust_bogus_server?': "'enabled' | 'disabled'",
  'hash_balance_factor?': 'number.integer | null',
  'hash_preserve_affinity?': "'always' | 'maxconn' | 'maxqueue'",
  'hash_type?': HashTypeSchema,
  'http-buffer-request?': "'enabled' | 'disabled'",
  'http-drop-request-trailers?': "'enabled' | 'disabled'",
  'http-no-delay?': "'enabled' | 'disabled'",
  'http_connection_mode?': "'httpclose' | 'http-server-close' | 'http-keep-alive'",
  'http_keep_alive_timeout?': 'number.integer >= 0 | null',
  'http_pretend_keepalive?': "'enabled' | 'disabled'",
  'http_request_timeout?': 'number.integer >= 0 | null',
  'http_restrict_req_hdr_names?': "'preserve' | 'delete' | 'reject'",
  'http_reuse?': "'aggressive' | 'always' | 'never' | 'safe'",
  'http_send_name_header?': type('string | null').describe(
    'The header string to use to send the server name',
  ),
  'httpchk_params?': HttpchkParamsSchema,
  'id?': 'number.integer | null',
  'ignore_persist?': type({ cond: "'if' | 'unless'", cond_test: 'string' }).describe(
    'This field is deprecated in favor of ignore_persist_list, and will be removed in a future release',
  ),
  'ignore_persist_list?': type(type({ cond: "'if' | 'unless'", cond_test: 'string' })).array(),
  'independent_streams?': "'enabled' | 'disabled'",
  'load_server_state_from_file?': "'global' | 'local' | 'none'",
  'log_health_checks?': "'enabled' | 'disabled'",
  'log_tag?': type('string').and(/^[^\s]+$/),
  'max_keep_alive_queue?': 'number.integer | null',
  'metadata?': type({ '[string]': type({}) }),
  'mode?': "'http' | 'tcp' | 'log'",
  'mysql_check_params?': MysqlCheckParamsSchema,
  name: type('string').and(/^[A-Za-z0-9-_.:]+$/),
  'nolinger?': "'enabled' | 'disabled'",
  'originalto?': OriginaltoSchema,
  'persist?': "'enabled' | 'disabled'",
  'persist_rule?': PersistRuleSchema,
  'pgsql_check_params?': PgsqlCheckParamsSchema,
  'prefer_last_server?': "'enabled' | 'disabled'",
  'queue_timeout?': 'number.integer >= 0 | null',
  'redispatch?': RedispatchSchema,
  'retries?': 'number.integer | null',
  'retry_on?': 'string',
  'server_fin_timeout?': 'number.integer >= 0 | null',
  'server_state_file_name?': 'string',
  'server_timeout?': 'number.integer >= 0 | null',
  'smtpchk_params?': SmtpchkParamsSchema,
  'source?': SourceSchema,
  'splice_auto?': "'enabled' | 'disabled'",
  'splice_request?': "'enabled' | 'disabled'",
  'splice_response?': "'enabled' | 'disabled'",
  'spop_check?': "'enabled' | 'disabled'",
  'srvtcpka?': "'enabled' | 'disabled'",
  'srvtcpka_cnt?': 'number.integer | null',
  'srvtcpka_idle?': 'number.integer | null',
  'srvtcpka_intvl?': 'number.integer | null',
  'stats_options?': StatsOptionsSchema,
  'stick_table?': ConfigStickTableSchema,
  'tarpit_timeout?': 'number.integer >= 0 | null',
  'tcp_smart_connect?': "'enabled' | 'disabled'",
  'tcpka?': "'enabled' | 'disabled'",
  'transparent?': "'enabled' | 'disabled'",
  'tunnel_timeout?': 'number.integer >= 0 | null',
  'use_fcgi_app?': 'string',
  'use_small_buffers?': UseSmallBuffersSchema,
  '+': 'reject',
})
  .describe('HAProxy backend configuration')
  .configure({ ref: 'backend_base' })

export type BackendBase = typeof BackendBaseSchema.infer

export const FilterConfigSchema = type({
  class:
    "'trace' | 'http-comp-req' | 'http-comp-res' | 'decomp-req' | 'decomp-res' | 'spoe' | 'cache-store' | 'fcgi' | 'bwlim-in' | 'bwlim-out' | 'lua'",
  'default_limit?': type('number.integer').describe(
    'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
  ),
  'default_period?': type('number.integer').describe(
    'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
  ),
  'enabled?': 'boolean',
  'id?': type('string')
    .and(/^[A-Za-z0-9._-]+$/)
    .describe(
      'Filter instance identifier. Required by trace, spoe, cache-store, fcgi,\nbandwidth limitation and lua classes. It is the cache name for cache-store,\nthe FCGI application name for fcgi and the registered Lua filter name for lua.',
    ),
  'key?': type('string').describe(
    'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
  ),
  'limit?': type('number.integer').describe(
    'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
  ),
  'lua_args?': type('string[]').describe(
    'Arguments passed to the filter registered as lua.<id>. Their meaning is\ndefined by the Lua script.',
  ),
  'metadata?': type({ '[string]': type({}) }),
  'min_size?': type('number.integer').describe(
    'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
  ),
  'spoe_config?': type('string').and(/^[^\s]+$/),
  'spoe_engine?': type('string').and(/^[^\s]+$/),
  'table?': type('string').describe(
    'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
  ),
  'trace_hexdump?': 'boolean',
  'trace_max_fwd?': 'number.integer | null',
  'trace_quiet?': 'boolean',
  'trace_rnd_forwarding?': 'boolean',
  'trace_rnd_parsing?': 'boolean',
  '+': 'reject',
})
  .describe('HAProxy filter instance configuration')
  .configure({ ref: 'filter_config' })

export type FilterConfig = typeof FilterConfigSchema.infer

export const FilterConfigsSchema = type(FilterConfigSchema)
  .array()
  .describe('HAProxy filter configurations array (corresponds to filter-config directive)')
  .configure({ ref: 'filter_configs' })

export type FilterConfigs = typeof FilterConfigsSchema.infer

export const FilterSchema = type({
  'app_name?': type('string')
    .and(/^[^\s]+$/)
    .describe('Name of the fcgi-app section this filter will use.'),
  'bandwidth_limit_name?': type('string')
    .and(/^[^\s]+$/)
    .describe(
      "Filter name that will be used by 'set-bandwidth-limit' actions to reference a specific bandwidth limitation filter",
    ),
  'cache_name?': type('string').and(/^[^\s]+$/),
  'default_limit?': type('number.integer').describe(
    'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
  ),
  'default_period?': type('number.integer').describe(
    'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
  ),
  'key?': type('string').describe(
    'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
  ),
  'limit?': type('number.integer').describe(
    'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
  ),
  'lua_args?': type('string[]').describe(
    'Optional arguments passed to the Lua filter constructor.',
  ),
  'lua_name?': type('string')
    .and(/^[^\s]+$/)
    .describe(
      "Name of the Lua filter as registered by core.register_filter(), used in the 'filter lua.<name>' directive.",
    ),
  'metadata?': type({ '[string]': type({}) }),
  'min_size?': type('number.integer').describe(
    'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
  ),
  'spoe_config?': type('string').and(/^[^\s]+$/),
  'spoe_engine?': type('string').and(/^[^\s]+$/),
  'table?': type('string').describe(
    'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
  ),
  'trace_hexdump?': 'boolean',
  'trace_max_fwd?': 'number.integer | null',
  'trace_name?': type('string').and(/^[^\s]+$/),
  'trace_quiet?': 'boolean',
  'trace_rnd_forwarding?': 'boolean',
  'trace_rnd_parsing?': 'boolean',
  type: "'bwlim-in' | 'bwlim-out' | 'cache' | 'compression' | 'comp-req' | 'comp-res' | 'fcgi-app' | 'spoe' | 'trace' | 'lua'",
  '+': 'reject',
})
  .describe('HAProxy filters')
  .configure({ ref: 'filter' })

export type Filter = typeof FilterSchema.infer

export const FiltersSchema = type(FilterSchema)
  .array()
  .describe('HAProxy filters array (corresponds to filter directive)')
  .configure({ ref: 'filters' })

export type Filters = typeof FiltersSchema.infer

export const FilterSelectorSchema = type({
  class: type('string').and(/^[A-Za-z0-9._-]+$/),
  'id?': type('string')
    .and(/^[A-Za-z0-9._-]+$/)
    .describe(
      'Filter instance identifier. Required by trace, spoe, cache-store, fcgi,\nbandwidth limitation and lua classes.',
    ),
  '+': 'reject',
})
  .describe('Filter class or class/instance reference')
  .configure({ ref: 'filter_selector' })

export type FilterSelector = typeof FilterSelectorSchema.infer

export const FilterRuleSchema = type({
  filters: type(type(FilterSelectorSchema).array()).and(type('unknown[] >= 1')),
  'metadata?': type({ '[string]': type({}) }),
  type: "'enable' | 'disable'",
  '+': 'reject',
})
  .describe('Ordered filter enable or disable operation')
  .configure({ ref: 'filter_rule' })

export type FilterRule = typeof FilterRuleSchema.infer

export const FilterRulesSchema = type(FilterRuleSchema)
  .array()
  .describe(
    'HAProxy filter enable/disable rules array (corresponds to filter-enable and filter-disable directives)',
  )
  .configure({ ref: 'filter_rules' })

export type FilterRules = typeof FilterRulesSchema.infer

export const FilterSequenceRuleSchema = type({
  direction: "'before' | 'after'",
  instance: FilterSelectorSchema,
  target: FilterSelectorSchema,
  '+': 'reject',
}).configure({ ref: 'filter_sequence_rule' })

export type FilterSequenceRule = typeof FilterSequenceRuleSchema.infer

export const FilterSequenceSchema = type({
  'metadata?': type({ '[string]': type({}) }),
  rules: type(type(FilterSequenceRuleSchema).array()).and(type('unknown[] >= 1')),
  side: "'global' | 'request' | 'response'",
  '+': 'reject',
})
  .describe('Ordered filter sequence rule line')
  .configure({ ref: 'filter_sequence' })

export type FilterSequence = typeof FilterSequenceSchema.infer

export const FilterSequencesSchema = type(FilterSequenceSchema)
  .array()
  .describe('HAProxy filter sequence lines array (corresponds to filter-sequence directive)')
  .configure({ ref: 'filter_sequences' })

export type FilterSequences = typeof FilterSequencesSchema.infer

export const HttpAfterResponseRuleSchema = type({
  'acl_file?': type('string').and(/^[^\s]+$/),
  'acl_keyfmt?': type('string').and(/^[^\s]+$/),
  'capture_id?': 'number.integer | null',
  'capture_len?': 'number.integer',
  'capture_sample?': type('string').and(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/),
  'cond?': "'if' | 'unless'",
  'cond_test?': 'string',
  'hdr_expr?': 'string',
  'hdr_format?': 'string',
  'hdr_match?': 'string',
  'hdr_method?': 'string',
  'hdr_name?': 'string',
  'hdr_prefix?': 'string',
  'log_level?':
    "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug' | 'silent'",
  'log_profile?': 'string',
  'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
    .array()
    .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
  'map_file?': type('string').and(/^[^\s]+$/),
  'map_keyfmt?': type('string').and(/^[^\s]+$/),
  'map_valuefmt?': type('string').and(/^[^\s]+$/),
  'metadata?': type({ '[string]': type({}) }),
  'sc_expr?': 'string',
  'sc_id?': 'number.integer',
  'sc_idx?': 'number.integer',
  'sc_int?': 'number.integer | null',
  'status?': 'number.integer >= 100 & number.integer <= 999',
  'status_reason?': 'string',
  'strict_mode?': "'on' | 'off'",
  type: type.enumerated(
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
  ),
  'var_expr?': 'string',
  'var_format?': 'string',
  'var_name?': type('string').and(/^[^\s]+$/),
  'var_scope?': type('string').and(/^[^\s]+$/),
  '+': 'reject',
})
  .describe(
    'HAProxy HTTP after response rule configuration (corresponds to http-after-response directives)',
  )
  .configure({ ref: 'http_after_response_rule' })

export type HttpAfterResponseRule = typeof HttpAfterResponseRuleSchema.infer

export const HttpAfterResponseRulesSchema = type(HttpAfterResponseRuleSchema)
  .array()
  .describe(
    'HAProxy HTTP after response rules array (corresponds to http-after-response directives)',
  )
  .configure({ ref: 'http_after_response_rules' })

export type HttpAfterResponseRules = typeof HttpAfterResponseRulesSchema.infer

export const ReturnHeaderSchema = type({ fmt: 'string', name: 'string' }).configure({
  ref: 'return_header',
})

export type ReturnHeader = typeof ReturnHeaderSchema.infer

export const HttpCheckSchema = type({
  'addr?': type('string').and(/^[^\s]+$/),
  'alpn?': type('string').and(/^[^\s]+$/),
  'body?': 'string',
  'body_log_format?': 'string',
  'check_comment?': 'string',
  'default?': 'boolean',
  'error_status?': "'L7OKC' | 'L7RSP' | 'L7STS' | 'L6RSP' | 'L4CON'",
  'exclamation_mark?': 'boolean',
  'headers?': type(ReturnHeaderSchema).array(),
  'linger?': 'boolean',
  'match?': "'status' | 'rstatus' | 'hdr' | 'fhdr' | 'string' | 'rstring'",
  'metadata?': type({ '[string]': type({}) }),
  'method?':
    "'HEAD' | 'PUT' | 'POST' | 'GET' | 'TRACE' | 'PATCH' | 'DELETE' | 'CONNECT' | 'OPTIONS'",
  'min_recv?': 'number.integer | null',
  'ok_status?': "'L7OK' | 'L7OKC' | 'L6OK' | 'L4OK'",
  'on_error?': 'string',
  'on_success?': 'string',
  'pattern?': 'string',
  'port?': 'number.integer >= 1 & number.integer <= 65535 | null',
  'port_string?': 'string',
  'proto?': 'string',
  'send_proxy?': 'boolean',
  'sni?': 'string',
  'ssl?': 'boolean',
  'status-code?': 'string',
  'tout_status?': "'L7TOUT' | 'L6TOUT' | 'L4TOUT'",
  type: "'comment' | 'connect' | 'disable-on-404' | 'expect' | 'send' | 'send-state' | 'set-var' | 'set-var-fmt' | 'unset-var'",
  'uri?': 'string',
  'uri_log_format?': 'string',
  'var_expr?': 'string',
  'var_format?': 'string',
  'var_name?': type('string').and(/^[^\s]+$/),
  'var_scope?': type('string').and(/^[^\s]+$/),
  'version?': 'string',
  'via_socks4?': 'boolean',
}).configure({ ref: 'http_check' })

export type HttpCheck = typeof HttpCheckSchema.infer

export const HttpChecksSchema = type(HttpCheckSchema).array().configure({ ref: 'http_checks' })

export type HttpChecks = typeof HttpChecksSchema.infer

export const HttpErrorRuleSchema = type({
  'metadata?': type({ '[string]': type({}) }),
  'return_content?': 'string',
  'return_content_format?':
    "'default-errorfiles' | 'errorfile' | 'errorfiles' | 'file' | 'lf-file' | 'string' | 'lf-string'",
  'return_content_type?': 'string | null',
  'return_hdrs?': type(ReturnHeaderSchema).array(),
  status: type.enumerated(
    200,
    400,
    401,
    403,
    404,
    405,
    407,
    408,
    410,
    413,
    425,
    429,
    500,
    501,
    502,
    503,
    504,
  ),
  type: "'status'",
  '+': 'reject',
})
  .describe('HAProxy HTTP error rule configuration (corresponds to http-error directives)')
  .configure({ ref: 'http_error_rule' })

export type HttpErrorRule = typeof HttpErrorRuleSchema.infer

export const HttpErrorRulesSchema = type(HttpErrorRuleSchema)
  .array()
  .describe('HAProxy HTTP error rules array (corresponds to http-error directives)')
  .configure({ ref: 'http_error_rules' })

export type HttpErrorRules = typeof HttpErrorRulesSchema.infer

export const HttpRequestRuleSchema = type({
  'acl_file?': type('string').and(/^[^\s]+$/),
  'acl_keyfmt?': type('string').and(/^[^\s]+$/),
  'auth_realm?': type('string').and(/^[^\s]+$/),
  'bandwidth_limit_limit?': 'string',
  'bandwidth_limit_name?': 'string',
  'bandwidth_limit_period?': 'string',
  'cache_name?': type('string').and(/^[^\s]+$/),
  'capture_id?': 'number.integer | null',
  'capture_len?': 'number.integer',
  'capture_sample?': type('string').and(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/),
  'cond?': "'if' | 'unless'",
  'cond_test?': 'string',
  'deny_status?': 'number.integer >= 200 & number.integer <= 599 | null',
  'expr?': 'string',
  'hdr_expr?': 'string',
  'hdr_format?': 'string',
  'hdr_match?': 'string',
  'hdr_method?': 'string',
  'hdr_name?': 'string',
  'hdr_prefix?': 'string',
  'hint_format?': type('string').and(/^[^\s]+$/),
  'hint_name?': type('string').and(/^[^\s]+$/),
  'log_level?':
    "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug' | 'silent'",
  'log_profile?': 'string',
  'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
    .array()
    .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
  'lua_action?': type('string').and(/^[^\s]+$/),
  'lua_params?': 'string',
  'map_file?': type('string').and(/^[^\s]+$/),
  'map_keyfmt?': type('string').and(/^[^\s]+$/),
  'map_valuefmt?': type('string').and(/^[^\s]+$/),
  'mark_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
  'metadata?': type({ '[string]': type({}) }),
  'method_fmt?': type('string').and(/^[^\s]+$/),
  'nice_value?': 'number.integer >= -1024 & number.integer <= 1024',
  'no_early_hints?': 'boolean',
  'normalizer?':
    "'fragment-encode' | 'fragment-strip' | 'path-merge-slashes' | 'path-strip-dot' | 'path-strip-dotdot' | 'percent-decode-unreserved' | 'percent-to-uppercase' | 'query-sort-by-name'",
  'normalizer_full?': 'boolean',
  'normalizer_strict?': 'boolean',
  'path_fmt?': type('string').and(/^[^\s]+$/),
  'path_match?': type('string').and(/^[^\s]+$/),
  'protocol?': "'ipv4' | 'ipv6'",
  'query-fmt?': 'string',
  'redir_code?': '301 | 302 | 303 | 307 | 308 | null',
  'redir_option?': 'string',
  'redir_type?': "'location' | 'prefix' | 'scheme'",
  'redir_value?': type('string').and(/^[^\s]+$/),
  'resolvers?': 'string',
  'return_content?': 'string',
  'return_content_format?':
    "'default-errorfiles' | 'errorfile' | 'errorfiles' | 'file' | 'lf-file' | 'string' | 'lf-string'",
  'return_content_type?': 'string | null',
  'return_hdrs?': type(ReturnHeaderSchema).array(),
  'return_status_code?': 'number.integer >= 200 & number.integer <= 599 | null',
  'rst_ttl?': 'number.integer',
  'sc_expr?': 'string',
  'sc_id?': 'number.integer',
  'sc_idx?': 'number.integer',
  'sc_int?': 'number.integer | null',
  'service_name?': 'string',
  'spoe_engine?': type('string').and(/^[^\s]+$/),
  'spoe_group?': type('string').and(/^[^\s]+$/),
  'strict_mode?': "'on' | 'off'",
  'timeout?': 'string',
  'timeout_type?': "'client' | 'connect' | 'queue' | 'server' | 'tarpit' | 'tunnel'",
  'tos_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
  'track_sc_key?': type('string').and(/^[^\s]+$/),
  'track_sc_stick_counter?': 'number.integer | null',
  'track_sc_table?': type('string').and(/^[^\s]+$/),
  type: type.enumerated(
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
  ),
  'uri-fmt?': 'string',
  'uri-match?': 'string',
  'var_expr?': 'string',
  'var_format?': 'string',
  'var_name?': type('string').and(/^[^\s]+$/),
  'var_scope?': type('string').and(/^[^\s]+$/),
  'wait_at_least?': 'number.integer | null',
  'wait_time?': 'number.integer >= 0 | null',
  '+': 'reject',
})
  .describe('HAProxy HTTP request rule configuration (corresponds to http-request directives)')
  .configure({ ref: 'http_request_rule' })

export type HttpRequestRule = typeof HttpRequestRuleSchema.infer

export const HttpRequestRulesSchema = type(HttpRequestRuleSchema)
  .array()
  .describe('HAProxy HTTP request rules array (corresponds to http-request directives)')
  .configure({ ref: 'http_request_rules' })

export type HttpRequestRules = typeof HttpRequestRulesSchema.infer

export const HttpResponseRuleSchema = type({
  'acl_file?': type('string').and(/^[^\s]+$/),
  'acl_keyfmt?': type('string').and(/^[^\s]+$/),
  'bandwidth_limit_limit?': 'string',
  'bandwidth_limit_name?': 'string',
  'bandwidth_limit_period?': 'string',
  'cache_name?': type('string').and(/^[^\s]+$/),
  'capture_id?': 'number.integer | null',
  'capture_sample?': type('string').and(/^[^\s]+$/),
  'cond?': "'if' | 'unless'",
  'cond_test?': 'string',
  'deny_status?': 'number.integer >= 200 & number.integer <= 599 | null',
  'expr?': 'string',
  'hdr_expr?': 'string',
  'hdr_format?': 'string',
  'hdr_match?': 'string',
  'hdr_method?': 'string',
  'hdr_name?': 'string',
  'hdr_prefix?': 'string',
  'log_level?':
    "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug' | 'silent'",
  'log_profile?': 'string',
  'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
    .array()
    .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
  'lua_action?': type('string').and(/^[^\s]+$/),
  'lua_params?': 'string',
  'map_file?': type('string').and(/^[^\s]+$/),
  'map_keyfmt?': type('string').and(/^[^\s]+$/),
  'map_valuefmt?': type('string').and(/^[^\s]+$/),
  'mark_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
  'metadata?': type({ '[string]': type({}) }),
  'nice_value?': 'number.integer >= -1024 & number.integer <= 1024',
  'redir_code?': '301 | 302 | 303 | 307 | 308 | null',
  'redir_option?': 'string',
  'redir_type?': "'location' | 'prefix' | 'scheme'",
  'redir_value?': type('string').and(/^[^\s]+$/),
  'return_content?': 'string',
  'return_content_format?':
    "'default-errorfiles' | 'errorfile' | 'errorfiles' | 'file' | 'lf-file' | 'string' | 'lf-string'",
  'return_content_type?': 'string | null',
  'return_hdrs?': type(ReturnHeaderSchema).array(),
  'return_status_code?': 'number.integer >= 200 & number.integer <= 599 | null',
  'rst_ttl?': 'number.integer',
  'sc_expr?': 'string',
  'sc_id?': 'number.integer',
  'sc_idx?': 'number.integer',
  'sc_int?': 'number.integer | null',
  'spoe_engine?': type('string').and(/^[^\s]+$/),
  'spoe_group?': type('string').and(/^[^\s]+$/),
  'status?': 'number.integer >= 100 & number.integer <= 999',
  'status_reason?': 'string',
  'strict_mode?': "'on' | 'off'",
  'timeout?': 'string',
  'timeout_type?': "'client' | 'connect' | 'queue' | 'server' | 'tarpit' | 'tunnel'",
  'tos_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
  'track_sc_key?': type('string').and(/^[^\s]+$/),
  'track_sc_stick_counter?': 'number.integer | null',
  'track_sc_table?': type('string').and(/^[^\s]+$/),
  type: type.enumerated(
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
  ),
  'var_expr?': 'string',
  'var_format?': 'string',
  'var_name?': type('string').and(/^[^\s]+$/),
  'var_scope?': type('string').and(/^[^\s]+$/),
  'wait_at_least?': 'number.integer | null',
  'wait_time?': 'number.integer >= 0 | null',
  '+': 'reject',
})
  .describe('HAProxy HTTP response rule configuration (corresponds to http-response directives)')
  .configure({ ref: 'http_response_rule' })

export type HttpResponseRule = typeof HttpResponseRuleSchema.infer

export const HttpResponseRulesSchema = type(HttpResponseRuleSchema)
  .array()
  .describe('HAProxy HTTP response rules array (corresponds to http-response directives)')
  .configure({ ref: 'http_response_rules' })

export type HttpResponseRules = typeof HttpResponseRulesSchema.infer

export const LogTargetSchema = type({
  'address?': type('string').and(/^[^\s]+$/),
  'facility?': type.enumerated(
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
  ),
  'format?': "'local' | 'rfc3164' | 'rfc5424' | 'priority' | 'short' | 'timed' | 'iso' | 'raw'",
  'global?': 'boolean',
  'length?': 'number.integer',
  'level?': "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug'",
  'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
    .array()
    .describe(
      'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
    ),
  'metadata?': type({ '[string]': type({}) }),
  'minlevel?': "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug'",
  'nolog?': 'boolean',
  'profile?': 'string',
  'sample_range?': 'string',
  'sample_size?': 'number.integer',
  '+': 'reject',
})
  .describe('Per-instance logging of events and traffic.')
  .configure({ ref: 'log_target' })

export type LogTarget = typeof LogTargetSchema.infer

export const LogTargetsSchema = type(LogTargetSchema)
  .array()
  .describe('HAProxy log target array (corresponds to log directives)')
  .configure({ ref: 'log_targets' })

export type LogTargets = typeof LogTargetsSchema.infer

export const ServerSwitchingRuleSchema = type({
  'cond?': "'if' | 'unless'",
  'cond_test?': 'string',
  'metadata?': type({ '[string]': type({}) }),
  target_server: type('string').and(/^[^\s]+$/),
  '+': 'reject',
})
  .describe('HAProxy server switching rule configuration (corresponds to use-server directive)')
  .configure({ ref: 'server_switching_rule' })

export type ServerSwitchingRule = typeof ServerSwitchingRuleSchema.infer

export const ServerSwitchingRulesSchema = type(ServerSwitchingRuleSchema)
  .array()
  .describe('HAProxy backend server switching rules array (corresponds to use-server directives)')
  .configure({ ref: 'server_switching_rules' })

export type ServerSwitchingRules = typeof ServerSwitchingRulesSchema.infer

export const ServerTemplateSchema = type(ServerParamsSchema)
  .and(
    type({
      fqdn: 'string',
      'id?': 'number.integer | null',
      'metadata?': type({ '[string]': type({}) }),
      num_or_range: 'string',
      'port?': 'number.integer >= 1 & number.integer <= 65535 | null',
      prefix: type('string').and(/^[^\s]+$/),
    }),
  )
  .describe('Set a template to initialize servers with shared parameters.')
  .configure({ ref: 'server_template' })

export type ServerTemplate = typeof ServerTemplateSchema.infer

export const ServerSchema = type(ServerParamsSchema)
  .and(
    type({
      address: type('string').and(/^[^\s]+$/),
      'id?': 'number.integer | null',
      'metadata?': type({ '[string]': type({}) }),
      name: type('string').and(/^[^\s]+$/),
      'port?': 'number.integer >= 1 & number.integer <= 65535 | null',
    }),
  )
  .describe('HAProxy backend server configuration')
  .configure({ ref: 'server' })

export type Server = typeof ServerSchema.infer

export const StickRuleSchema = type({
  'cond?': "'if' | 'unless'",
  'cond_test?': 'string',
  'metadata?': type({ '[string]': type({}) }),
  pattern: type('string').and(/^[^\s]+$/),
  'table?': type('string').and(/^[^\s]+$/),
  type: "'match' | 'on' | 'store-request' | 'store-response'",
  '+': 'reject',
})
  .describe(
    'Define a pattern used to create an entry in a stickiness table or matching condition or associate a user to a server.',
  )
  .configure({ ref: 'stick_rule' })

export type StickRule = typeof StickRuleSchema.infer

export const StickRulesSchema = type(StickRuleSchema)
  .array()
  .describe(
    'HAProxy backend stick rules array (corresponds to stick store-request, stick match, stick on, stick store-response)',
  )
  .configure({ ref: 'stick_rules' })

export type StickRules = typeof StickRulesSchema.infer

export const TcpCheckSchema = type({
  action:
    "'comment' | 'connect' | 'expect' | 'send' | 'send-lf' | 'send-binary' | 'send-binary-lf' | 'set-var' | 'set-var-fmt' | 'unset-var'",
  'addr?': type('string').and(/^[^\s]+$/),
  'alpn?': type('string').and(/^[^\s]+$/),
  'check_comment?': 'string',
  'data?': 'string',
  'default?': 'boolean',
  'error_status?': "'L7OKC' | 'L7RSP' | 'L7STS' | 'L6RSP' | 'L4CON'",
  'exclamation_mark?': 'boolean',
  'fmt?': 'string',
  'hex_fmt?': 'string',
  'hex_string?': 'string',
  'linger?': 'boolean',
  'match?': "'string' | 'rstring' | 'string-lf' | 'binary' | 'rbinary' | 'binary-lf'",
  'metadata?': type({ '[string]': type({}) }),
  'min_recv?': 'number.integer',
  'ok_status?': "'L7OK' | 'L7OKC' | 'L6OK' | 'L4OK'",
  'on_error?': 'string',
  'on_success?': 'string',
  'pattern?': 'string',
  'port?': 'number.integer >= 1 & number.integer <= 65535 | null',
  'port_string?': 'string',
  'proto?': 'string',
  'send_proxy?': 'boolean',
  'sni?': 'string',
  'ssl?': 'boolean',
  'status-code?': 'string',
  'tout_status?': "'L7TOUT' | 'L6TOUT' | 'L4TOUT'",
  'var_expr?': 'string',
  'var_fmt?': 'string',
  'var_name?': type('string').and(/^[^\s]+$/),
  'var_scope?': type('string').and(/^[^\s]+$/),
  'via_socks4?': 'boolean',
}).configure({ ref: 'tcp_check' })

export type TcpCheck = typeof TcpCheckSchema.infer

export const TcpChecksSchema = type(TcpCheckSchema).array().configure({ ref: 'tcp_checks' })

export type TcpChecks = typeof TcpChecksSchema.infer

export const TcpRequestRuleSchema = type({
  'action?': type.enumerated(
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
  ),
  'bandwidth_limit_limit?': 'string',
  'bandwidth_limit_name?': 'string',
  'bandwidth_limit_period?': 'string',
  'capture_len?': 'number.integer',
  'capture_sample?': type('string').and(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/),
  'cond?': "'if' | 'unless'",
  'cond_test?': 'string',
  'expr?': 'string',
  'gpt_value?': 'string',
  'log_level?':
    "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug' | 'silent'",
  'log_profile?': 'string',
  'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
    .array()
    .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
  'lua_action?': type('string').and(/^[^\s]+$/),
  'lua_params?': 'string',
  'mark_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
  'metadata?': type({ '[string]': type({}) }),
  'nice_value?': 'number.integer >= -1024 & number.integer <= 1024',
  'resolve_protocol?': "'ipv4' | 'ipv6'",
  'resolve_resolvers?': 'string',
  'resolve_var?': 'string',
  'rst_ttl?': 'number.integer',
  'sc_idx?': 'string',
  'sc_inc_id?': 'string',
  'sc_int?': 'number.integer | null',
  'server_name?': 'string',
  'service_name?': 'string',
  'spoe_engine_name?': 'string',
  'spoe_group_name?': 'string',
  'switch_mode_proto?': 'string',
  'timeout?': 'number.integer | null',
  'tos_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
  'track_key?': 'string',
  'track_stick_counter?': 'number.integer | null',
  'track_table?': 'string',
  type: "'connection' | 'content' | 'inspect-delay' | 'session'",
  'var_format?': 'string',
  'var_name?': type('string').and(/^[^\s]+$/),
  'var_scope?': type('string').and(/^[^\s]+$/),
  '+': 'reject',
})
  .describe('HAProxy TCP Request Rule configuration (corresponds to tcp-request)')
  .configure({ ref: 'tcp_request_rule' })

export type TcpRequestRule = typeof TcpRequestRuleSchema.infer

export const TcpRequestRulesSchema = type(TcpRequestRuleSchema)
  .array()
  .describe('HAProxy TCP request rules array (corresponds to tcp-request directive)')
  .configure({ ref: 'tcp_request_rules' })

export type TcpRequestRules = typeof TcpRequestRulesSchema.infer

export const TcpResponseRuleSchema = type({
  'action?': type.enumerated(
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
  ),
  'bandwidth_limit_limit?': 'string',
  'bandwidth_limit_name?': 'string',
  'bandwidth_limit_period?': 'string',
  'cond?': "'if' | 'unless'",
  'cond_test?': 'string',
  'expr?': 'string',
  'log_level?':
    "'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug' | 'silent'",
  'log_profile?': 'string',
  'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
    .array()
    .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
  'lua_action?': type('string').and(/^[^\s]+$/),
  'lua_params?': 'string',
  'mark_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
  'metadata?': type({ '[string]': type({}) }),
  'nice_value?': 'number.integer >= -1024 & number.integer <= 1024',
  'rst_ttl?': 'number.integer',
  'sc_expr?': 'string',
  'sc_id?': 'number.integer',
  'sc_idx?': 'number.integer',
  'sc_int?': 'number.integer | null',
  'spoe_engine?': type('string').and(/^[^\s]+$/),
  'spoe_group?': type('string').and(/^[^\s]+$/),
  'timeout?': 'number.integer | null',
  'tos_value?': type('string').and(/^(0x[0-9A-Fa-f]+|[0-9]+)$/),
  type: "'content' | 'inspect-delay'",
  'var_format?': 'string',
  'var_name?': type('string').and(/^[^\s]+$/),
  'var_scope?': type('string').and(/^[^\s]+$/),
  '+': 'reject',
})
  .describe('HAProxy TCP Response Rule configuration (corresponds to tcp-response)')
  .configure({ ref: 'tcp_response_rule' })

export type TcpResponseRule = typeof TcpResponseRuleSchema.infer

export const TcpResponseRulesSchema = type(TcpResponseRuleSchema)
  .array()
  .describe('HAProxy TCP response rules array (corresponds to tcp-response directive)')
  .configure({ ref: 'tcp_response_rules' })

export type TcpResponseRules = typeof TcpResponseRulesSchema.infer

export const BackendSchema = type(BackendBaseSchema)
  .and(
    type({
      'acl_list?': AclsSchema,
      'filter_config_list?': FilterConfigsSchema,
      'filter_list?': FiltersSchema,
      'filter_rule_list?': FilterRulesSchema,
      'filter_sequence_list?': FilterSequencesSchema,
      'http_after_response_rule_list?': HttpAfterResponseRulesSchema,
      'http_check_list?': HttpChecksSchema,
      'http_error_rule_list?': HttpErrorRulesSchema,
      'http_request_rule_list?': HttpRequestRulesSchema,
      'http_response_rule_list?': HttpResponseRulesSchema,
      'log_target_list?': LogTargetsSchema,
      'server_switching_rule_list?': ServerSwitchingRulesSchema,
      'server_templates?': type({ '[string]': ServerTemplateSchema }),
      'servers?': type({ '[string]': ServerSchema }),
      'stick_rule_list?': StickRulesSchema,
      'tcp_check_rule_list?': TcpChecksSchema,
      'tcp_request_rule_list?': TcpRequestRulesSchema,
      'tcp_response_rule_list?': TcpResponseRulesSchema,
    }),
  )
  .describe('Backend with all its children resources')
  .configure({ ref: 'backend' })

export type Backend = typeof BackendSchema.infer

export const BackendSwitchingRuleSchema = type({
  'cond?': "'if' | 'unless'",
  'cond_test?': 'string',
  'metadata?': type({ '[string]': type({}) }),
  name: type('string').and(/^[^\s]+$/),
  '+': 'reject',
})
  .describe('HAProxy backend switching rule configuration (corresponds to use_backend directive)')
  .configure({ ref: 'backend_switching_rule' })

export type BackendSwitchingRule = typeof BackendSwitchingRuleSchema.infer

export const BackendSwitchingRulesSchema = type(BackendSwitchingRuleSchema)
  .array()
  .describe('HAProxy backend switching rules array (corresponds to use_backend directives)')
  .configure({ ref: 'backend_switching_rules' })

export type BackendSwitchingRules = typeof BackendSwitchingRulesSchema.infer

export const BackendsSchema = type(BackendSchema)
  .array()
  .describe('HAProxy backends array')
  .configure({ ref: 'backends' })

export type Backends = typeof BackendsSchema.infer

export const BindParamsSchema = type({
  'accept_netscaler_cip?': 'number.integer',
  'accept_proxy?': 'boolean',
  'allow_0rtt?': 'boolean',
  'alpn?': type('string').and(/^[^\s]+$/),
  'backlog?': 'string',
  'ca_ignore_err?': 'string',
  'ca_sign_file?': 'string',
  'ca_sign_pass?': 'string',
  'ca_verify_file?': 'string',
  'cc?': 'string',
  'ciphers?': 'string',
  'ciphersuites?': 'string',
  'client_sigalgs?': 'string',
  'crl_file?': 'string',
  'crt_ignore_err?': 'string',
  'crt_list?': type('string').describe(
    "All of the certificate list files delimited by ':' as mentioned as a crt-list on the bind line.",
  ),
  'curves?': 'string',
  'default_crt_list?': type(type('string').and(/^[^\s]+$/)).array(),
  'defer_accept?': 'boolean',
  'ecdhe?': 'string',
  'expose_fd_listeners?': 'boolean',
  'force_sslv3?': type('boolean').describe(
    'This field is deprecated in favor of sslv3, and will be removed in a future release',
  ),
  'force_strict_sni?': "'enabled' | 'disabled'",
  'force_tlsv10?': type('boolean').describe(
    'This field is deprecated in favor of tlsv10, and will be removed in a future release',
  ),
  'force_tlsv11?': type('boolean').describe(
    'This field is deprecated in favor of tlsv11, and will be removed in a future release',
  ),
  'force_tlsv12?': type('boolean').describe(
    'This field is deprecated in favor of tlsv12, and will be removed in a future release',
  ),
  'force_tlsv13?': type('boolean').describe(
    'This field is deprecated in favor of tlsv13, and will be removed in a future release',
  ),
  'generate_certificates?': 'boolean',
  'gid?': 'number.integer',
  'group?': 'string',
  'guid_prefix?': type('string').and(/^[A-Za-z0-9-_.:]+$/),
  'http_hardening?': type('string')
    .and(/^[^\s]+$/)
    .describe(
      'Name of the http-hardening profile applied to connections accepted on this bind,\nor "auto" to use no explicit profile.\n',
    ),
  'id?': 'string',
  'idle_ping?': 'number.integer >= 0 | null',
  'interface?': 'string',
  'ktls?': "'on' | 'off'",
  'label?': 'string',
  'level?': "'user' | 'operator' | 'admin'",
  'maxconn?': 'number.integer',
  'mode?': 'string',
  'mss?': 'string',
  'namespace?': 'string',
  'nbconn?': 'number.integer',
  'nice?': 'number.integer',
  'no_alpn?': 'boolean',
  'no_ca_names?': 'boolean',
  'no_sslv3?': type('boolean').describe(
    'This field is deprecated in favor of sslv3, and will be removed in a future release',
  ),
  'no_strict_sni?': 'boolean',
  'no_tls_tickets?': type('boolean').describe(
    'This field is deprecated in favor of tls_tickets, and will be removed in a future release',
  ),
  'no_tlsv10?': type('boolean').describe(
    'This field is deprecated in favor of tlsv10, and will be removed in a future release',
  ),
  'no_tlsv11?': type('boolean').describe(
    'This field is deprecated in favor of tlsv11, and will be removed in a future release',
  ),
  'no_tlsv12?': type('boolean').describe(
    'This field is deprecated in favor of tlsv12, and will be removed in a future release',
  ),
  'no_tlsv13?': type('boolean').describe(
    'This field is deprecated in favor of tlsv13, and will be removed in a future release',
  ),
  'npn?': 'string',
  'prefer_client_ciphers?': 'boolean',
  'proto?': 'string',
  'quic-cc-algo?': "'cubic' | 'newreno' | 'bbr' | 'nocc'",
  'quic-force-retry?': 'boolean',
  'quic-socket?': "'connection' | 'listener'",
  'quic_cc_algo_burst_size?': 'number.integer >= 0 & number.integer <= 1024 | null',
  'quic_cc_algo_max_window?': 'number.integer >= 10 & number.integer <= 4194304 | null',
  'severity_output?': "'none' | 'number' | 'string'",
  'shards?': type('string').and(/^(by-thread|by-group|[0-9]+)$/),
  'sigalgs?': 'string',
  'ssl?': 'boolean',
  'ssl_cafile?': type('string').and(/^[^\s]+$/),
  'ssl_certificate?': type('string')
    .and(/^[^\s]+$/)
    .describe("All of the certificates delimited by ':' as mentioned as a crt on the bind line."),
  'ssl_max_ver?': "'SSLv3' | 'TLSv1.0' | 'TLSv1.1' | 'TLSv1.2' | 'TLSv1.3'",
  'ssl_min_ver?': "'SSLv3' | 'TLSv1.0' | 'TLSv1.1' | 'TLSv1.2' | 'TLSv1.3'",
  'sslv3?': "'enabled' | 'disabled'",
  'strict_sni?': 'boolean',
  'tcp_md5sig?': type('string').and(/^[^\s]+$/),
  'tcp_ss?': type('1 | 2 | 3').describe(
    'Sets the TCP Save SYN option for all incoming connections instantiated from this listening socket',
  ),
  'tcp_user_timeout?': 'number.integer | null',
  'tfo?': 'boolean',
  'thread?': 'string',
  'tls_ticket_keys?': 'string',
  'tls_tickets?': "'enabled' | 'disabled'",
  'tlsv10?': "'enabled' | 'disabled'",
  'tlsv11?': "'enabled' | 'disabled'",
  'tlsv12?': "'enabled' | 'disabled'",
  'tlsv13?': "'enabled' | 'disabled'",
  'transparent?': 'boolean',
  'uid?': 'string',
  'user?': 'string',
  'v4v6?': 'boolean',
  'v6only?': 'boolean',
  'verify?': "'none' | 'optional' | 'required'",
  '+': 'reject',
}).configure({ ref: 'bind_params' })

export type BindParams = typeof BindParamsSchema.infer

export const BindSchema = type(BindParamsSchema)
  .and(
    type({
      'address?': type('string').and(/^[^\s]+$/),
      'metadata?': type({ '[string]': type({}) }),
      name: type('string').and(/^[^\s]+$/),
      'port?': 'number.integer >= 1 & number.integer <= 65535 | null',
      'port-range-end?': 'number.integer >= 1 & number.integer <= 65535 | null',
      '+': 'reject',
    }),
  )
  .describe('HAProxy frontend bind configuration')
  .configure({ ref: 'bind' })

export type Bind = typeof BindSchema.infer

export const BindsSchema = type(BindSchema)
  .array()
  .describe('HAProxy frontend binds array (corresponds to bind directives)')
  .configure({ ref: 'binds' })

export type Binds = typeof BindsSchema.infer

export const CacheSchema = type({
  'early_hints?': type(
    type({
      mode: "'on' | 'off' | 'only'",
      'ratio?': 'number.integer >= 1 & number.integer <= 99 | null',
    }),
  ).or('null'),
  'max_age?': 'number.integer',
  'max_object_size?': 'number.integer',
  'max_secondary_entries?': 'number.integer',
  'metadata?': type({ '[string]': type({}) }),
  name: type('string').and(/^[A-Za-z0-9-_.:]+$/),
  'process_vary?': 'boolean | null',
  'total_max_size?': 'number.integer >= 1 & number.integer <= 4095',
})
  .describe('HAPRoxy Cache section')
  .configure({ ref: 'cache' })

export type Cache = typeof CacheSchema.infer

export const CachesSchema = type(CacheSchema)
  .array()
  .describe('HAProxy caches array')
  .configure({ ref: 'caches' })

export type Caches = typeof CachesSchema.infer

export const CaptureSchema = type({
  length: 'number.integer',
  'metadata?': type({ '[string]': type({}) }),
  type: "'request' | 'response'",
}).configure({ ref: 'capture' })

export type Capture = typeof CaptureSchema.infer

export const CapturesSchema = type(CaptureSchema).array().configure({ ref: 'captures' })

export type Captures = typeof CapturesSchema.infer

export const ConsulSchema = type({
  address: type('string').and(/^[^\s]+$/),
  'defaults?': type('string').describe(
    'Name of the defaults section to be used in backends created by this service',
  ),
  'description?': 'string',
  enabled: 'boolean',
  'health_check_policy?': type("'none' | 'any' | 'all' | 'min'").describe(
    "Defines the health check conditions required for each node to be considered valid for the service.\n  none: all nodes are considered valid\n  any: a node is considered valid if any one health check is 'passing'\n  all: a node is considered valid if all health checks are 'passing'\n  min: a node is considered valid if the number of 'passing' checks is greater or equal to the 'health_check_policy_min' value.\n    If the node has less health checks configured then 'health_check_policy_min' it is considered invalid.",
  ),
  'health_check_policy_min?': 'number.integer',
  'id?': type(type('string').and(/^[^\s]+$/))
    .or('null')
    .describe('Auto generated ID.'),
  'mode?': "'http' | 'https'",
  'name?': 'string',
  'namespace?': 'string',
  port: 'number.integer >= 1 & number.integer <= 65535',
  retry_timeout: type('number.integer >= 1').describe(
    'Duration in seconds in-between data pulling requests to the consul server',
  ),
  'server_slots_base?': 'number.integer',
  'server_slots_growth_increment?': 'number.integer',
  'server_slots_growth_type?': "'linear' | 'exponential'",
  'service_allowlist?': type(type('string').and(/^[^\s]+$/)).array(),
  'service_denylist?': type(type('string').and(/^[^\s]+$/)).array(),
  'service_name_regexp?': type('string').describe(
    'Regular expression used to filter services by name.',
  ),
  'token?': type('string').and(/^[^\s]+$/),
  '+': 'reject',
})
  .describe('Consul server configuration')
  .configure({ ref: 'consul' })

export type Consul = typeof ConsulSchema.infer

export const ConsulsSchema = type(ConsulSchema)
  .array()
  .describe('Consuls array')
  .configure({ ref: 'consuls' })

export type Consuls = typeof ConsulsSchema.infer

export const CrtLoadSchema = type({
  'acme?': type('string').describe('ACME section name to use'),
  'alias?': type('string').describe('Certificate alias'),
  'bits?': type('number.integer | null').describe(
    'Number of bits used with generate-dummy and the RSA key type (default 2048)',
  ),
  certificate: type('string').describe('Certificate filename'),
  'curves?': type('string').describe(
    'Curves used with generate-dummy and the ECDSA key type (default P-384)',
  ),
  'domains?': type('string[]').describe(
    'List of domains used to generate the certificate with ACME',
  ),
  'generate_dummy?': type("'enabled' | 'disabled'").describe(
    'Generate a private key and self-signed certificate at configuration parsing time (default disabled)',
  ),
  'ips?': type('string[]').describe(
    'List of IP addresses included as IP SANs in the ACME certificate',
  ),
  'issuer?': type('string').describe('OCSP issuer filename'),
  'jwt?': type("'enabled' | 'disabled'").describe(
    'Allow this certificate to be used for JWT validation or decryption (default disabled)',
  ),
  'key?': type('string').describe('Private key filename'),
  'keytype?': type("'RSA' | 'ECDSA'").describe(
    'Private key type used with generate-dummy (default RSA)',
  ),
  'metadata?': type({ '[string]': type({}) }),
  'ocsp?': type('string').describe('OCSP response filename'),
  'ocsp_update?': type("'enabled' | 'disabled'").describe('Automatic OCSP response update'),
  'sctl?': type('string').describe('Signed Certificate Timestamp List filename'),
})
  .describe('Loads a certificate from a store with options')
  .configure({ ref: 'crt_load' })

export type CrtLoad = typeof CrtLoadSchema.infer

export const CrtLoadsSchema = type(CrtLoadSchema)
  .array()
  .describe('List of certificates to load from a Certificate Store')
  .configure({ ref: 'crt_loads' })

export type CrtLoads = typeof CrtLoadsSchema.infer

export const CrtStoreBaseSchema = type({
  'crt_base?': type('string').describe('Default directory to fetch SSL certificates from'),
  'key_base?': type('string').describe('Default directory to fetch SSL private keys from'),
  'metadata?': type({ '[string]': type({}) }),
  name: type('string').and(/^[A-Za-z0-9-_]+$/),
  '+': 'reject',
})
  .describe('Storage mechanism to load and store certificates used in the configuration')
  .configure({ ref: 'crt_store_base' })

export type CrtStoreBase = typeof CrtStoreBaseSchema.infer

export const CrtStoreSchema = type(CrtStoreBaseSchema)
  .and(type({ 'crt_loads?': type({ '[string]': CrtLoadSchema }) }))
  .describe('Storage mechanism to load and store certificates used in the configuration')
  .configure({ ref: 'crt_store' })

export type CrtStore = typeof CrtStoreSchema.infer

export const CrtStoresSchema = type(CrtStoreSchema)
  .array()
  .describe('List of Certificate Stores')
  .configure({ ref: 'crt_stores' })

export type CrtStores = typeof CrtStoresSchema.infer

export const DebugOptionsSchema = type({
  'anonkey?': 'number.integer >= 0 & number.integer <= 4294967295 | null',
  'counters?': "'enabled' | 'disabled'",
  'quick_exit?': 'boolean',
  'quiet?': 'boolean',
  'stress_level?': 'number.integer >= 0 & number.integer <= 9 | null',
  'zero_warning?': 'boolean',
}).configure({ ref: 'debug_options' })

export type DebugOptions = typeof DebugOptionsSchema.infer

export const DefaultBindSchema = type(BindParamsSchema)
  .and(
    type({ 'metadata?': type({ '[string]': type({}) }), 'name?': type('string').and(/^[^\s]+$/) }),
  )
  .describe('HAProxy default bind configuration')
  .configure({ ref: 'default_bind' })

export type DefaultBind = typeof DefaultBindSchema.infer

export const MonitorUriSchema = type('string').configure({ ref: 'monitor_uri' })

export type MonitorUri = typeof MonitorUriSchema.infer

export const DefaultsBaseSchema = type({
  'abortonclose?': "'enabled' | 'disabled'",
  'accept_invalid_http_request?': "'enabled' | 'disabled'",
  'accept_invalid_http_response?': "'enabled' | 'disabled'",
  'accept_unsafe_violations_in_http_request?': "'enabled' | 'disabled'",
  'accept_unsafe_violations_in_http_response?': "'enabled' | 'disabled'",
  'adv_check?':
    "'httpchk' | 'ldap-check' | 'mysql-check' | 'pgsql-check' | 'redis-check' | 'smtpchk' | 'ssl-hello-chk' | 'tcp-check'",
  'allbackups?': "'enabled' | 'disabled'",
  'backlog?': 'number.integer | null',
  'balance?': BalanceSchema,
  'check_timeout?': 'number.integer | null',
  'checkcache?': "'enabled' | 'disabled'",
  'clflog?': 'boolean',
  'client_fin_timeout?': 'number.integer >= 0 | null',
  'client_hs_timeout?': 'number.integer >= 0 | null',
  'client_timeout?': 'number.integer >= 0 | null',
  'clitcpka?': "'enabled' | 'disabled'",
  'clitcpka_cnt?': 'number.integer | null',
  'clitcpka_idle?': 'number.integer | null',
  'clitcpka_intvl?': 'number.integer | null',
  'compression?': CompressionSchema,
  'connect_timeout?': 'number.integer >= 0 | null',
  'contstats?': "'enabled'",
  'cookie?': CookieSchema,
  'default_backend?': type('string').and(/^[A-Za-z0-9-_.:]+$/),
  'default_server?': DefaultServerSchema,
  'disable_h2_upgrade?': "'enabled' | 'disabled'",
  'disabled?': 'boolean',
  'dontlog_normal?': "'enabled' | 'disabled'",
  'dontlognull?': "'enabled' | 'disabled'",
  'dynamic_cookie_key?': type('string').and(/^[^\s]+$/),
  'email_alert?': EmailAlertSchema,
  'enabled?': 'boolean',
  'error_files?': type(ErrorfileSchema).array(),
  'error_log_format?': 'string',
  'errorfiles_from_http_errors?': type(ErrorfilesSchema).array(),
  'errorloc302?': ErrorlocSchema,
  'errorloc303?': ErrorlocSchema,
  'external_check?': "'enabled' | 'disabled'",
  'external_check_command?': type('string').and(/^[^\s]+$/),
  'external_check_path?': type('string').and(/^[^\s]+$/),
  'forwarded?': ForwardedSchema,
  'forwardfor?': ForwardforSchema,
  'from?': type('string').and(/^[A-Za-z0-9-_.:]+$/),
  'fullconn?': 'number.integer | null',
  'h1_case_adjust_bogus_client?': "'enabled' | 'disabled'",
  'h1_case_adjust_bogus_server?': "'enabled' | 'disabled'",
  'hash_balance_factor?': 'number.integer | null',
  'hash_preserve_affinity?': "'always' | 'maxconn' | 'maxqueue'",
  'hash_type?': HashTypeSchema,
  'http-buffer-request?': "'enabled' | 'disabled'",
  'http-drop-request-trailers?': "'enabled' | 'disabled'",
  'http-drop-response-trailers?': "'enabled' | 'disabled'",
  'http_connection_mode?': "'httpclose' | 'http-server-close' | 'http-keep-alive'",
  'http_ignore_probes?': "'enabled' | 'disabled'",
  'http_keep_alive_timeout?': 'number.integer >= 0 | null',
  'http_no_delay?': "'enabled' | 'disabled'",
  'http_pretend_keepalive?': "'enabled' | 'disabled'",
  'http_request_timeout?': 'number.integer >= 0 | null',
  'http_restrict_req_hdr_names?': "'preserve' | 'delete' | 'reject'",
  'http_reuse?': "'aggressive' | 'always' | 'never' | 'safe'",
  'http_send_name_header?': type('string | null').describe('Add the server name to a request'),
  'http_use_proxy_header?': "'enabled' | 'disabled'",
  'httpchk_params?': HttpchkParamsSchema,
  'httplog?': 'boolean',
  'httpslog?': "'enabled' | 'disabled'",
  'idle_close_on_response?': "'enabled' | 'disabled'",
  'independent_streams?': "'enabled' | 'disabled'",
  'load_server_state_from_file?': "'global' | 'local' | 'none'",
  'log_format?': 'string',
  'log_format_sd?': 'string',
  'log_health_checks?': "'enabled' | 'disabled'",
  'log_separate_errors?': "'enabled' | 'disabled'",
  'log_steps?': type(
    "'accept' | 'request' | 'connect' | 'response' | 'close' | 'error' | 'any'",
  ).array(),
  'log_tag?': type('string').and(/^[^\s]+$/),
  'logasap?': "'enabled' | 'disabled'",
  'max_keep_alive_queue?': type('number.integer | null').describe(
    'Maximum server queue size for maintaining keep-alive connections',
  ),
  'max_session_srv_conns?': 'number.integer >= 0 | null',
  'maxconn?': 'number.integer | null',
  'metadata?': type({ '[string]': type({}) }),
  'mode?': "'tcp' | 'http' | 'log'",
  'monitor_uri?': MonitorUriSchema,
  'mysql_check_params?': MysqlCheckParamsSchema,
  name: type('string').and(/^[A-Za-z0-9-_.:]+$/),
  'nolinger?': "'enabled' | 'disabled'",
  'originalto?': OriginaltoSchema,
  'persist?': "'enabled' | 'disabled'",
  'persist_rule?': PersistRuleSchema,
  'pgsql_check_params?': PgsqlCheckParamsSchema,
  'prefer_last_server?': "'enabled' | 'disabled'",
  'queue_timeout?': 'number.integer >= 0 | null',
  'rate_limit_sessions?': 'number.integer >= 0 & number.integer <= 4294967295 | null',
  'redispatch?': RedispatchSchema,
  'retries?': 'number.integer | null',
  'retry_on?': type('string').describe(
    'Specify when to attempt to automatically retry a failed request',
  ),
  'server_fin_timeout?': 'number.integer >= 0 | null',
  'server_timeout?': 'number.integer >= 0 | null',
  'smtpchk_params?': SmtpchkParamsSchema,
  'socket_stats?': "'enabled' | 'disabled'",
  'source?': SourceSchema,
  'splice_auto?': "'enabled' | 'disabled'",
  'splice_request?': "'enabled' | 'disabled'",
  'splice_response?': "'enabled' | 'disabled'",
  'spop_check?': "'enabled' | 'disabled'",
  'srvtcpka?': "'enabled' | 'disabled'",
  'srvtcpka_cnt?': 'number.integer | null',
  'srvtcpka_idle?': 'number.integer | null',
  'srvtcpka_intvl?': 'number.integer | null',
  'stats_options?': StatsOptionsSchema,
  'tarpit_timeout?': 'number.integer >= 0 | null',
  'tcp_clflog?': 'boolean',
  'tcp_smart_accept?': "'enabled' | 'disabled'",
  'tcp_smart_connect?': "'enabled' | 'disabled'",
  'tcpka?': "'enabled' | 'disabled'",
  'tcplog?': 'boolean',
  'transparent?': "'enabled' | 'disabled'",
  'tunnel_timeout?': 'number.integer >= 0 | null',
  'unique_id_format?': 'string',
  'unique_id_header?': 'string',
  'use_small_buffers?': UseSmallBuffersSchema,
  '+': 'reject',
})
  .describe('HAProxy defaults configuration')
  .configure({ ref: 'defaults_base' })

export type DefaultsBase = typeof DefaultsBaseSchema.infer

export const QuicInitialRuleSchema = type({
  'cond?': "'if' | 'unless'",
  'cond_test?': 'string',
  'log_profile?': 'string',
  'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
    .array()
    .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
  'metadata?': type({ '[string]': type({}) }),
  type: "'reject' | 'accept' | 'send-retry' | 'dgram-drop' | 'do-log'",
  '+': 'reject',
})
  .describe('QUIC Initial configuration')
  .configure({ ref: 'quic_initial_rule' })

export type QuicInitialRule = typeof QuicInitialRuleSchema.infer

export const QuicInitialRulesSchema = type(QuicInitialRuleSchema)
  .array()
  .configure({ ref: 'quic_initial_rules' })

export type QuicInitialRules = typeof QuicInitialRulesSchema.infer

export const DefaultsSchema = type(DefaultsBaseSchema)
  .and(
    type({
      'acl_list?': AclsSchema,
      'filter_config_list?': FilterConfigsSchema,
      'filter_rule_list?': FilterRulesSchema,
      'filter_sequence_list?': FilterSequencesSchema,
      'http_after_response_rule_list?': HttpAfterResponseRulesSchema,
      'http_check_list?': HttpChecksSchema,
      'http_error_rule_list?': HttpErrorRulesSchema,
      'http_request_rule_list?': HttpRequestRulesSchema,
      'http_response_rule_list?': HttpResponseRulesSchema,
      'log_target_list?': LogTargetsSchema,
      'quic_initial_rule_list?': QuicInitialRulesSchema,
      'tcp_check_rule_list?': TcpChecksSchema,
      'tcp_request_rule_list?': TcpRequestRulesSchema,
      'tcp_response_rule_list?': TcpResponseRulesSchema,
    }),
  )
  .describe('Defaults with all its children resources')
  .configure({ ref: 'defaults' })

export type Defaults = typeof DefaultsSchema.infer

export const DefaultsSectionsSchema = type(DefaultsSchema)
  .array()
  .describe('HAProxy defaults sections array')
  .configure({ ref: 'defaults_sections' })

export type DefaultsSections = typeof DefaultsSectionsSchema.infer

export const DeviceAtlasOptionsSchema = type({
  'json_file?': 'string',
  'log_level?': 'string',
  'properties_cookie?': 'string',
  'separator?': 'string',
}).configure({ ref: 'device_atlas_options' })

export type DeviceAtlasOptions = typeof DeviceAtlasOptionsSchema.infer

export const DgramBindSchema = type({
  'address?': type('string').and(/^[^\s]+$/),
  'interface?': 'string',
  'metadata?': type({ '[string]': type({}) }),
  name: type('string').and(/^[^\s]+$/),
  'namespace?': 'string',
  'port?': 'number.integer >= 1 & number.integer <= 65535 | null',
  'port-range-end?': 'number.integer >= 1 & number.integer <= 65535 | null',
  'transparent?': 'boolean',
})
  .describe('HAProxy log forward dgram bind configuration')
  .configure({ ref: 'dgram_bind' })

export type DgramBind = typeof DgramBindSchema.infer

export const DgramBindsSchema = type(DgramBindSchema)
  .array()
  .describe('HAProxy dgram bind array')
  .configure({ ref: 'dgram_binds' })

export type DgramBinds = typeof DgramBindsSchema.infer

export const EmailAlertsSchema = type(EmailAlertSchema)
  .array()
  .describe('Email Alerts array (corresponds to email-alert directives)')
  .configure({ ref: 'email_alerts' })

export type EmailAlerts = typeof EmailAlertsSchema.infer

export const EndpointSchema = type({
  'description?': type('string').describe('Endpoint description'),
  'title?': type('string').describe('Endpoint title'),
  'url?': type('string').describe('Path to the endpoint'),
})
  .describe('Endpoint definition')
  .configure({ ref: 'endpoint' })

export type Endpoint = typeof EndpointSchema.infer

export const EndpointsSchema = type(EndpointSchema)
  .array()
  .describe('Collection of endpoints')
  .configure({ ref: 'endpoints' })

export type Endpoints = typeof EndpointsSchema.infer

export const EnvironmentOptionsSchema = type({
  'presetenv?': type(type({ name: 'string', value: 'string' })).array(),
  'resetenv?': type('string').describe(
    'Remove all environment variables except the ones specified',
  ),
  'setenv?': type(type({ name: 'string', value: 'string' })).array(),
  'unsetenv?': type('string').describe('Removes environment variables specified in arguments'),
}).configure({ ref: 'environment_options' })

export type EnvironmentOptions = typeof EnvironmentOptionsSchema.infer

export const ErrorSchema = type({ code: 'number.integer | null', message: 'string | null' })
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) => ['code', 'message'].includes(key) || type('string').allows(value),
    ),
  )
  .describe('API Error')
  .configure({ ref: 'error' })

export type Error = typeof ErrorSchema.infer

export const FcgiLogStderrSchema = type({
  'address?': 'string',
  'facility?': 'string',
  'format?': 'string',
  'global?': 'boolean',
  'len?': 'number.integer',
  'level?': 'string',
  'minlevel?': 'string',
  'sample?': type({ ranges: 'string', size: 'number.integer' }),
})
  .describe(
    'Enables logging of STDERR messages that the FastCGI application reports.\nIt is an optional setting. By default, HAProxy Enterprise ignores STDERR messages.',
  )
  .configure({ ref: 'fcgi_log_stderr' })

export type FcgiLogStderr = typeof FcgiLogStderrSchema.infer

export const FcgiPassHeaderSchema = type({
  'cond?': "'if' | 'unless'",
  'cond_test?': 'string',
  'name?': 'string',
})
  .describe(
    'Specifies the name of a request header to pass to the FastCGI application.\nOptionally, you can follow it with an ACL-based condition, in which case the FastCGI application evaluates it only if the condition is true.\nMost request headers are already available to the FastCGI application with the prefix "HTTP".\nThus, you only need this directive to pass headers that are purposefully omitted.\nCurrently, the headers "Authorization", "Proxy-Authorization", and hop-by-hop headers are omitted.\nNote that the headers "Content-type" and "Content-length" never pass to the FastCGI application because they are already converted into parameters.',
  )
  .configure({ ref: 'fcgi_pass_header' })

export type FcgiPassHeader = typeof FcgiPassHeaderSchema.infer

export const FcgiSetParamSchema = type({
  'cond?': "'if' | 'unless'",
  'cond_test?': 'string',
  'format?': 'string',
  'name?': 'string',
})
  .describe(
    'Sets a FastCGI parameter to pass to this application.\nIts value, defined by <format> can take a formatted string, the same as the log directive.\nOptionally, you can follow it with an ACL-based condition, in which case the FastCGI application evaluates it only if the condition is true.',
  )
  .configure({ ref: 'fcgi_set_param' })

export type FcgiSetParam = typeof FcgiSetParamSchema.infer

export const FcgiAppBaseSchema = type({
  docroot: type('string').describe(
    'Defines the document root on the remote host. The parameter serves to build the default value of FastCGI parameters SCRIPT_FILENAME and PATH_TRANSLATED. It is a mandatory setting.',
  ),
  'get_values?': type("'enabled' | 'disabled'").describe(
    'Enables or disables the retrieval of variables related to connection management.',
  ),
  'index?': type('string').describe(
    'Defines the script name to append after a URI that ends with a slash ("/") to set the default value for the FastCGI parameter SCRIPT_NAME. It is an optional setting.',
  ),
  'keep_conn?': type("'enabled' | 'disabled'").describe(
    'Tells the FastCGI application whether or not to keep the connection open after it sends a response. If disabled, the FastCGI application closes the connection after responding to this request.',
  ),
  'log_stderrs?': type(FcgiLogStderrSchema).array(),
  'max_reqs?': type('number.integer >= 1').describe(
    'Defines the maximum number of concurrent requests this application can accept. If the FastCGI application retrieves the variable FCGI_MAX_REQS during connection establishment, it can override this option. Furthermore, if the application does not do multiplexing, it will ignore this option.',
  ),
  'metadata?': type({ '[string]': type({}) }),
  'mpxs_conns?': type("'enabled' | 'disabled'").describe(
    'Enables or disables the support of connection multiplexing. If the FastCGI application retrieves the variable FCGI_MPXS_CONNS during connection establishment, it can override this option.',
  ),
  name: type('string')
    .and(/^[^\s]+$/)
    .describe('Declares a FastCGI application'),
  'pass_headers?': type(FcgiPassHeaderSchema).array(),
  'path_info?': type('string').describe(
    'Defines a regular expression to extract the script-name and the path-info from the URI.\nThus, <regex> must have two captures: the first to capture the script name, and the second to capture the path- info.\nIf not defined, it does not perform matching on the URI, and does not fill the FastCGI parameters PATH_INFO and PATH_TRANSLATED.',
  ),
  'set_params?': type(FcgiSetParamSchema).array(),
})
  .describe('HAProxy FastCGI application configuration')
  .configure({ ref: 'fcgi_app_base' })

export type FcgiAppBase = typeof FcgiAppBaseSchema.infer

export const FcgiAppSchema = type(FcgiAppBaseSchema)
  .and(type({ 'acl_list?': AclsSchema }))
  .describe('App with all its children resources')
  .configure({ ref: 'fcgi_app' })

export type FcgiApp = typeof FcgiAppSchema.infer

export const FcgiAppsSchema = type(FcgiAppSchema).array().configure({ ref: 'fcgi_apps' })

export type FcgiApps = typeof FcgiAppsSchema.infer

export const FiftyOneDegreesOptionsSchema = type({
  'cache_size?': 'number.integer',
  'data_file?': 'string',
  'property_name_list?': 'string',
  'property_separator?': 'string',
}).configure({ ref: 'fifty_one_degrees_options' })

export type FiftyOneDegreesOptions = typeof FiftyOneDegreesOptionsSchema.infer

export const ForceBeSwitchSchema = type({
  cond: "'if' | 'unless'",
  cond_test: 'string',
  'metadata?': type({ '[string]': type({}) }),
})
  .describe(
    'Allow content switching to select a backend instance even if it is\ndisabled or unpublished. May appear multiple times on a frontend.\n',
  )
  .configure({ ref: 'force_be_switch' })

export type ForceBeSwitch = typeof ForceBeSwitchSchema.infer

export const ForceBeSwitchesSchema = type(ForceBeSwitchSchema)
  .array()
  .configure({ ref: 'force_be_switches' })

export type ForceBeSwitches = typeof ForceBeSwitchesSchema.infer

export const MonitorFailSchema = type({ cond: "'if' | 'unless'", cond_test: 'string' }).configure({
  ref: 'monitor_fail',
})

export type MonitorFail = typeof MonitorFailSchema.infer

export const FrontendBaseSchema = type({
  'abortonclose?': "'enabled' | 'disabled'",
  'accept_invalid_http_request?': "'enabled' | 'disabled'",
  'accept_unsafe_violations_in_http_request?': "'enabled' | 'disabled'",
  'backlog?': 'number.integer | null',
  'clflog?': 'boolean',
  'client_fin_timeout?': 'number.integer >= 0 | null',
  'client_hs_timeout?': 'number.integer >= 0 | null',
  'client_timeout?': 'number.integer >= 0 | null',
  'clitcpka?': "'enabled' | 'disabled'",
  'clitcpka_cnt?': 'number.integer | null',
  'clitcpka_idle?': 'number.integer | null',
  'clitcpka_intvl?': 'number.integer | null',
  'compression?': CompressionSchema,
  'contstats?': "'enabled'",
  'default_backend?': type('string').and(/^[A-Za-z0-9-_.:]+$/),
  'description?': 'string',
  'disable_h2_upgrade?': "'enabled' | 'disabled'",
  'disabled?': 'boolean',
  'dontlog_normal?': "'enabled' | 'disabled'",
  'dontlognull?': "'enabled' | 'disabled'",
  'email_alert?': EmailAlertSchema,
  'enabled?': 'boolean',
  'error_files?': type(ErrorfileSchema).array(),
  'error_log_format?': 'string',
  'errorfiles_from_http_errors?': type(ErrorfilesSchema).array(),
  'errorloc302?': ErrorlocSchema,
  'errorloc303?': ErrorlocSchema,
  'forwarded?': ForwardedSchema,
  'forwardfor?': ForwardforSchema,
  'from?': type('string').and(/^[A-Za-z0-9-_.:]+$/),
  'guid?': type('string').and(/^[A-Za-z0-9-_.:]+$/),
  'h1_case_adjust_bogus_client?': "'enabled' | 'disabled'",
  'http-buffer-request?': "'enabled' | 'disabled'",
  'http-drop-response-trailers?': "'enabled' | 'disabled'",
  'http_connection_mode?': "'httpclose' | 'http-server-close' | 'http-keep-alive'",
  'http_ignore_probes?': "'enabled' | 'disabled'",
  'http_keep_alive_timeout?': 'number.integer >= 0 | null',
  'http_no_delay?': "'enabled' | 'disabled'",
  'http_request_timeout?': 'number.integer >= 0 | null',
  'http_restrict_req_hdr_names?': "'preserve' | 'delete' | 'reject'",
  'http_use_proxy_header?': "'enabled' | 'disabled'",
  'httplog?': 'boolean',
  'httpslog?': "'enabled' | 'disabled'",
  'id?': 'number.integer | null',
  'idle_close_on_response?': "'enabled' | 'disabled'",
  'independent_streams?': "'enabled' | 'disabled'",
  'log_format?': 'string',
  'log_format_sd?': 'string',
  'log_separate_errors?': "'enabled' | 'disabled'",
  'log_steps?': type(
    "'accept' | 'request' | 'connect' | 'response' | 'close' | 'error' | 'any'",
  ).array(),
  'log_tag?': type('string').and(/^[A-Za-z0-9-_.:${}"]+$/),
  'logasap?': "'enabled' | 'disabled'",
  'max_session_srv_conns?': 'number.integer >= 0 | null',
  'maxconn?': 'number.integer | null',
  'metadata?': type({ '[string]': type({}) }),
  'mode?': "'http' | 'tcp'",
  'monitor_fail?': MonitorFailSchema,
  'monitor_uri?': MonitorUriSchema,
  name: type('string').and(/^[A-Za-z0-9-_.:]+$/),
  'nolinger?': "'enabled' | 'disabled'",
  'originalto?': OriginaltoSchema,
  'rate_limit_sessions?': 'number.integer >= 0 & number.integer <= 4294967295 | null',
  'socket_stats?': "'enabled' | 'disabled'",
  'splice_auto?': "'enabled' | 'disabled'",
  'splice_request?': "'enabled' | 'disabled'",
  'splice_response?': "'enabled' | 'disabled'",
  'stats_options?': StatsOptionsSchema,
  'stick_table?': ConfigStickTableSchema,
  'tarpit_timeout?': 'number.integer >= 0 | null',
  'tcp_clflog?': 'boolean',
  'tcp_smart_accept?': "'enabled' | 'disabled'",
  'tcpka?': "'enabled' | 'disabled'",
  'tcplog?': 'boolean',
  'unique_id_format?': 'string',
  'unique_id_header?': 'string',
  '+': 'reject',
})
  .describe('HAProxy frontend configuration')
  .configure({ ref: 'frontend_base' })

export type FrontendBase = typeof FrontendBaseSchema.infer

export const SslFrontUseSchema = type({
  'allow_0rtt?': 'boolean',
  'alpn?': 'string',
  'ca_file?': 'string',
  certificate: type('string')
    .and(/^[^\s]+$/)
    .describe('Certificate filename'),
  'ciphers?': 'string',
  'ciphersuites?': 'string',
  'client_sigalgs?': 'string',
  'crl_file?': 'string',
  'curves?': 'string',
  'ecdhe?': 'string',
  'issuer?': type('string').describe('OCSP issuer filename'),
  'key?': type('string').describe('Private key filename'),
  'metadata?': type({ '[string]': type({}) }),
  'no_alpn?': 'boolean',
  'no_ca_names?': 'boolean',
  'npn?': 'string',
  'ocsp?': type('string').describe('OCSP response filename'),
  'ocsp_update?': type("'enabled' | 'disabled'").describe('Automatic OCSP response update'),
  'sctl?': type('string').describe('Signed Certificate Timestamp List filename'),
  'sigalgs?': 'string',
  'ssl_max_ver?': "'SSLv3' | 'TLSv1.0' | 'TLSv1.1' | 'TLSv1.2' | 'TLSv1.3'",
  'ssl_min_ver?': "'SSLv3' | 'TLSv1.0' | 'TLSv1.1' | 'TLSv1.2' | 'TLSv1.3'",
  'verify?': "'none' | 'optional' | 'required'",
})
  .describe('Assign a certificate to the current frontend')
  .configure({ ref: 'ssl_front_use' })

export type SslFrontUse = typeof SslFrontUseSchema.infer

export const SslFrontUsesSchema = type(SslFrontUseSchema)
  .array()
  .configure({ ref: 'ssl_front_uses' })

export type SslFrontUses = typeof SslFrontUsesSchema.infer

export const FrontendSchema = type(FrontendBaseSchema)
  .and(
    type({
      'acl_list?': AclsSchema,
      'backend_switching_rule_list?': BackendSwitchingRulesSchema,
      'binds?': type({ '[string]': BindSchema }),
      'capture_list?': CapturesSchema,
      'filter_config_list?': FilterConfigsSchema,
      'filter_list?': FiltersSchema,
      'filter_rule_list?': FilterRulesSchema,
      'filter_sequence_list?': FilterSequencesSchema,
      'force_be_switch_list?': ForceBeSwitchesSchema,
      'http_after_response_rule_list?': HttpAfterResponseRulesSchema,
      'http_error_rule_list?': HttpErrorRulesSchema,
      'http_request_rule_list?': HttpRequestRulesSchema,
      'http_response_rule_list?': HttpResponseRulesSchema,
      'log_target_list?': LogTargetsSchema,
      'quic_initial_rule_list?': QuicInitialRulesSchema,
      'ssl_front_use_list?': SslFrontUsesSchema,
      'tcp_request_rule_list?': TcpRequestRulesSchema,
    }),
  )
  .describe('Frontend with all its children resources')
  .configure({ ref: 'frontend' })

export type Frontend = typeof FrontendSchema.infer

export const FrontendsSchema = type(FrontendSchema)
  .array()
  .describe('HAProxy frontends array')
  .configure({ ref: 'frontends' })

export type Frontends = typeof FrontendsSchema.infer

export const GeneralFileSchema = type({
  'description?': 'string',
  'file?': 'string',
  'id?': 'string',
  'size?': type('number.integer | null').describe('File size in bytes.'),
  'storage_name?': 'string',
})
  .describe('General use file')
  .configure({ ref: 'general_file' })

export type GeneralFile = typeof GeneralFileSchema.infer

export const GeneralFilesSchema = type(GeneralFileSchema)
  .array()
  .describe('Array of general use files')
  .configure({ ref: 'general_files' })

export type GeneralFiles = typeof GeneralFilesSchema.infer

export const HttpClientOptionsSchema = type({
  'resolvers_disabled?': "'enabled' | 'disabled'",
  'resolvers_id?': 'string',
  'resolvers_prefer?': "'ipv4' | 'ipv6'",
  'retries?': 'number.integer',
  'ssl_ca_file?': 'string',
  'ssl_verify?': "'' | 'none' | 'required' | null",
  'timeout_connect?': 'number.integer >= 0 | null',
}).configure({ ref: 'http_client_options' })

export type HttpClientOptions = typeof HttpClientOptionsSchema.infer

export const HttpCodesSchema = type({ value: type('string').and(/^[a-zA-Z0-9 +\-,]+$/) }).configure(
  { ref: 'http_codes' },
)

export type HttpCodes = typeof HttpCodesSchema.infer

export const JwtOptionsSchema = type({
  'allow_none_alg?': type('boolean').describe(
    'Allow unsigned JWTs using the none algorithm in the jwt_verify converter.',
  ),
  'decrypt_alg_list?': type('string').describe(
    'Colon-separated list of allowed JWT decryption algorithms; supports ALL and exclusions prefixed with !.',
  ),
  'decrypt_enc_list?': type('string').describe(
    'Colon-separated list of allowed JWT encryption algorithms; supports ALL and exclusions prefixed with !.',
  ),
}).configure({ ref: 'jwt_options' })

export type JwtOptions = typeof JwtOptionsSchema.infer

export const LuaOptionsSchema = type({
  'load_per_thread?': 'string',
  'loads?': type(type({ file: type('string').and(/^[^\s]+$/) })).array(),
  'prepend_path?': type(
    type({ path: type('string').and(/^[^\s]+$/), 'type?': "'path' | 'cpath'" }),
  ).array(),
}).configure({ ref: 'lua_options' })

export type LuaOptions = typeof LuaOptionsSchema.infer

export const OcspUpdateOptionsSchema = type({
  'disable?': 'boolean | null',
  'httpproxy?': type({
    'address?': type('string').and(/^[^\s]+$/),
    'port?': 'number.integer >= 1 & number.integer <= 65535 | null',
  }),
  'maxdelay?': type('number.integer | null').describe(
    'Sets the maximum interval between two automatic updates of the same OCSP response.This time is expressed in seconds',
  ),
  'mindelay?': type('number.integer | null').describe(
    'Sets the minimum interval between two automatic updates of the same OCSP response. This time is expressed in seconds',
  ),
  'mode?': "'enabled' | 'disabled'",
}).configure({ ref: 'ocsp_update_options' })

export type OcspUpdateOptions = typeof OcspUpdateOptionsSchema.infer

export const PerformanceOptionsSchema = type({
  'busy_polling?': 'boolean',
  'fd_hard_limit?': 'number.integer | null',
  'max_spread_checks?': 'number.integer >= 0 | null',
  'maxcompcpuusage?': 'number.integer',
  'maxcomprate?': type('number.integer').describe('Maximum per-process input compression rate'),
  'maxconn?': 'number.integer',
  'maxconnrate?': type('number.integer').describe(
    'Maximum per-process number of concurrent connections',
  ),
  'maxpipes?': 'number.integer',
  'maxsessrate?': type('number.integer').describe(
    'Maximum per-process number of sessions per second',
  ),
  'maxzlibmem?': type('number.integer').describe(
    'Maximum amount of RAM in megabytes per process usable by the zlib',
  ),
  'no_memory_trimming?': type('boolean').describe(
    'Disables memory trimming (malloc_trim) on memory shortage or reload',
  ),
  'noepoll?': type('boolean').describe(
    'Disable the use of the "epoll" event polling system on Linux',
  ),
  'noevports?': type('boolean').describe(
    'Disable the use of the event ports event polling system on SunOS system derived from Solaris 10 and later',
  ),
  'nogetaddrinfo?': type('boolean').describe('Disable the use of getaddrinfo for name resolving'),
  'nokqueue?': type('boolean').describe(
    'Disable the use of the "kqueue" event polling system on BSD',
  ),
  'noktls?': type('boolean').describe(
    'Disables the use of ktls. It is equivalent to the command line argument "-dT"',
  ),
  'nopoll?': type('boolean').describe('Disable the use of the "poll" event polling system'),
  'noreuseport?': 'boolean',
  'nosplice?': type('boolean').describe(
    'Disable the use of kernel tcp splicing between sockets on Linux',
  ),
  'profiling_memory?': type("'enabled' | 'disabled'").describe(
    'Enable or disables per-function memory profiling',
  ),
  'profiling_tasks?': type("'auto' | 'enabled' | 'disabled'").describe(
    'Enable or disables per-task CPU profiling',
  ),
  'server_state_base?': type('string').and(/^[^\s]+$/),
  'server_state_file?': type('string').and(/^[^\s]+$/),
  'spread_checks?': type('number.integer').describe('Add some randomness in the check interval'),
  'thread_hard_limit?': 'number.integer | null',
}).configure({ ref: 'performance_options' })

export type PerformanceOptions = typeof PerformanceOptionsSchema.infer

export const SslOptionsSchema = type({
  'acme_scheduler?': "'auto' | 'off'",
  'ca_base?': 'string',
  'crt_base?': 'string',
  'default_bind_ciphers?': 'string',
  'default_bind_ciphersuites?': 'string',
  'default_bind_client_sigalgs?': 'string',
  'default_bind_curves?': 'string',
  'default_bind_options?': 'string',
  'default_bind_sigalgs?': 'string',
  'default_server_ciphers?': 'string',
  'default_server_ciphersuites?': 'string',
  'default_server_client_sigalgs?': 'string',
  'default_server_curves?': 'string',
  'default_server_options?': 'string',
  'default_server_sigalgs?': 'string',
  'dh_param_file?': 'string',
  'engines?': type(type({ 'algorithms?': 'string | null', name: 'string' })).array(),
  'issuers_chain_path?': 'string',
  'key_base?': 'string',
  'load_extra_del_ext?': type('boolean').describe(
    'Remove the certificate file extension before appending the extra file extension (foobar.crt loads foobar.key instead of foobar.crt.key)',
  ),
  'load_extra_files?': 'string',
  'maxsslconn?': type('number.integer').describe(
    'Maximum per-process number of concurrent SSL connections',
  ),
  'maxsslrate?': type('number.integer').describe(
    'Maximum per-process number of SSL sessions per second',
  ),
  'mode_async?': "'enabled' | 'disabled'",
  'passphrase_cmd?': 'string',
  'propquery?': 'string',
  'provider?': 'string',
  'provider_path?': 'string',
  'security_level?': 'number.integer >= 0 & number.integer <= 5 | null',
  'server_verify?': "'none' | 'required'",
  'skip_self_issued_ca?': 'boolean',
}).configure({ ref: 'ssl_options' })

export type SslOptions = typeof SslOptionsSchema.infer

export const TuneBufferOptionsSchema = type({
  'buffers_limit?': 'number.integer | null',
  'buffers_reserve?': 'number.integer >= 2',
  'bufsize?': 'number.integer',
  'bufsize_large?': type('number.integer | null').describe(
    'Size in bytes of large buffers. By default, support for large buffers is not enabled.',
  ),
  'bufsize_small?': type('number.integer >= 1 | null').describe(
    'Size of small buffers (for memory-restrained situations)',
  ),
  'pipesize?': 'number.integer',
  'rcvbuf_backend?': 'number.integer | null',
  'rcvbuf_client?': 'number.integer | null',
  'rcvbuf_frontend?': 'number.integer | null',
  'rcvbuf_server?': 'number.integer | null',
  'recv_enough?': 'number.integer',
  'sndbuf_backend?': 'number.integer | null',
  'sndbuf_client?': 'number.integer | null',
  'sndbuf_frontend?': 'number.integer | null',
  'sndbuf_server?': 'number.integer | null',
}).configure({ ref: 'tune_buffer_options' })

export type TuneBufferOptions = typeof TuneBufferOptionsSchema.infer

export const TuneLuaOptionsSchema = type({
  'bool_sample_conversion?': "'normal' | 'pre-3.1-bug'",
  'burst_timeout?': 'number.integer >= 0 | null',
  'forced_yield?': 'number.integer',
  'log_loggers?': "'enabled' | 'disabled'",
  'log_stderr?': "'auto' | 'enabled' | 'disabled'",
  'maxmem?': 'number.integer | null',
  'openlibs?': type('string').describe(
    'Selects which Lua standard libraries are loaded. Accepts "all", "none", or a comma-separated list of: table, io, os, string, math, utf8, package, debug.',
  ),
  'service_timeout?': 'number.integer >= 0 | null',
  'session_timeout?': 'number.integer >= 0 | null',
  'task_timeout?': 'number.integer >= 0 | null',
}).configure({ ref: 'tune_lua_options' })

export type TuneLuaOptions = typeof TuneLuaOptionsSchema.infer

export const TuneOptionsSchema = type({
  'applet_zero_copy_forwarding?': type("'enabled' | 'disabled'").describe(
    'Enables of disabled the zero-copy forwarding of data for the applets',
  ),
  'cli_max_payload_size?': type('number.integer | null').describe(
    'Maximum size in bytes allowed for the payload passed to a command on the CLI',
  ),
  'comp_maxlevel?': 'number.integer',
  'defaults_purge?': 'boolean',
  'disable_fast_forward?': 'boolean',
  'disable_zero_copy_forwarding?': 'boolean',
  'epoll_mask_events?': type("'err' | 'hup' | 'rdhup'").array(),
  'events_max_events_at_once?': 'number.integer >= 1 & number.integer <= 10000',
  'fail_alloc?': 'boolean',
  'fd_edge_triggered?': "'enabled' | 'disabled'",
  'glitches_kill_cpu_usage?': 'number.integer >= 0 & number.integer <= 100 | null',
  'h1_be_glitches_threshold?': 'number.integer >= 0',
  'h1_fe_glitches_threshold?': 'number.integer >= 0',
  'h1_zero_copy_fwd_recv?': type("'enabled' | 'disabled'").describe(
    'enable or disable the zero-copy receives of data for the HTTP/1 multiplexer',
  ),
  'h1_zero_copy_fwd_send?': type("'enabled' | 'disabled'").describe(
    'enable or disable the zero-copy sends of data for the HTTP/1 multiplexer',
  ),
  'h2_be_glitches_threshold?': type('number.integer | null').describe(
    'Automatically kill a backend connection past a number of glitches',
  ),
  'h2_be_initial_window_size?': type('number.integer').describe(
    'Initial window size for outgoing connections',
  ),
  'h2_be_max_concurrent_streams?': type('number.integer').describe(
    'Maximum number of concurrent streams per outgoing connection',
  ),
  'h2_be_max_frames_at_once?': type('number.integer').describe(
    'Maximum number of HTTP/2 incoming frames processed at once on a backend connection',
  ),
  'h2_be_rxbuf?': type('number.integer | null').describe(
    'HTTP/2 receive buffer size for outgoing connections',
  ),
  'h2_fe_glitches_threshold?': type('number.integer | null').describe(
    'Automatically kill a frontend connection past a number of glitches',
  ),
  'h2_fe_initial_window_size?': type('number.integer').describe(
    'Initial window size for incoming connections',
  ),
  'h2_fe_max_concurrent_streams?': type('number.integer').describe(
    'Maximum number of concurrent streams per incoming connection',
  ),
  'h2_fe_max_frames_at_once?': type('number.integer').describe(
    'Maximum number of HTTP/2 incoming frames processed at once on a frontend connection',
  ),
  'h2_fe_max_rst_at_once?': type('number.integer').describe(
    'Maximum number of HTTP/2 incoming RST_STREAM frames processed at once on a frontend connection',
  ),
  'h2_fe_max_total_streams?': type('number.integer | null').describe(
    'Maximum number of total streams processed per incoming HTTP/2 connection',
  ),
  'h2_fe_rxbuf?': type('number.integer | null').describe(
    'HTTP/2 receive buffer size for incoming connections',
  ),
  'h2_header_table_size?': 'number.integer <= 65535',
  'h2_initial_window_size?': 'number.integer | null',
  'h2_log_errors?': type("'none' | 'connection' | 'stream'").describe(
    'Level of HTTP/2 demultiplexer errors that will generate a log',
  ),
  'h2_max_concurrent_streams?': 'number.integer',
  'h2_max_frame_size?': 'number.integer',
  'h2_zero_copy_fwd_send?': type("'enabled' | 'disabled'").describe(
    'enable or disable the zero-copy sends of data for the HTTP/2 multiplexer',
  ),
  'http_cookielen?': 'number.integer',
  'http_logurilen?': 'number.integer',
  'http_maxhdr?': 'number.integer >= 1 & number.integer <= 32767',
  'idle_pool_shared?': "'enabled' | 'disabled' | 'full'",
  'idletimer?': 'number.integer >= 0 & number.integer <= 65535 | null',
  'listener_default_shards?': "'by-process' | 'by-thread' | 'by-group'",
  'listener_multi_queue?': "'enabled' | 'disabled'",
  'max_checks_per_thread?': 'number.integer | null',
  'max_rules_at_once?': 'number.integer >= 0 | null',
  'maxaccept?': 'number.integer',
  'maxpollevents?': 'number.integer',
  'maxrewrite?': 'number.integer',
  'memory_hot_size?': 'number.integer | null',
  'notsent_lowat_client?': 'number.integer | null',
  'notsent_lowat_server?': 'number.integer | null',
  'pattern_cache_size?': 'number.integer | null',
  'peers_max_updates_at_once?': type('number.integer').describe(
    'Maximum number of stick-table updates at once',
  ),
  'pool_high_fd_ratio?': 'number.integer',
  'pool_low_fd_ratio?': 'number.integer',
  'pt_zero_copy_forwarding?': type("'enabled' | 'disabled'").describe(
    'enable or disable the zero-copy forwarding of data for the pass-through multiplexer',
  ),
  'renice_runtime?': type('number.integer >= -20 & number.integer <= 19 | null').describe(
    'Scheduling priority applied after the configuration parsing',
  ),
  'renice_startup?': type('number.integer >= -20 & number.integer <= 19 | null').describe(
    'Scheduling priority applied before the rest of the configuration',
  ),
  'ring_queues?': type('number.integer | null').describe(
    'Number of write queues in front of ring buffers',
  ),
  'runqueue_depth?': 'number.integer',
  'sched_low_latency?': "'enabled' | 'disabled'",
  'stick_counters?': 'number.integer | null',
  'streams_elasticity?': type('number.integer >= 0 | null').describe(
    'Target ratio of streams per frontend connection relative to the maximum number of concurrent connections',
  ),
  'takeover_other_tg_connections?': "'none' | 'restricted' | 'full'",
}).configure({ ref: 'tune_options' })

export type TuneOptions = typeof TuneOptionsSchema.infer

export const TuneQuicOptionsSchema = type({
  'be_cc_cubic_min_losses?': type('number.integer >= 1 | null').describe(
    'Number of lost packets needed for Cubic to consider a loss event on QUIC backend connections',
  ),
  'be_cc_hystart?': type("'enabled' | 'disabled'").describe(
    'Enables or disables the HyStart++ algorithm on QUIC backend connections',
  ),
  'be_cc_max_frame_loss?': type('number.integer | null').describe(
    'Number of times a single QUIC frame can be marked as lost before a backend connection is closed',
  ),
  'be_cc_max_win_size?': type('number.integer | null').describe(
    'Maximum congestion window size of a QUIC backend connection',
  ),
  'be_cc_reorder_ratio?': type('number.integer >= 0 & number.integer <= 100 | null').describe(
    'Ratio applied to the packet reordering threshold on QUIC backend connections',
  ),
  'be_max_idle_timeout?': type('number.integer >= 0 | null').describe(
    'QUIC max_idle_timeout transport parameter on the backend side',
  ),
  'be_sec_glitches_threshold?': type('number.integer | null').describe(
    'Automatically kill a QUIC backend connection past a number of glitches',
  ),
  'be_stream_data_ratio?': type('number.integer >= 0 & number.integer <= 100 | null').describe(
    'Limit of the data bytes in flight per stream, as a percentage of the QUIC backend stream rxbuf',
  ),
  'be_stream_max_concurrent?': type('number.integer | null').describe(
    'Maximum number of concurrent bidirectional streams per QUIC backend connection',
  ),
  'be_stream_rxbuf?': type('number.integer | null').describe(
    'Limit of the data bytes in flight over a QUIC backend connection',
  ),
  'be_tx_pacing?': type("'enabled' | 'disabled'").describe(
    'Enables or disables pacing for QUIC emission on the backend side',
  ),
  'be_tx_udp_gso?': type("'enabled' | 'disabled'").describe(
    'Enables or disables UDP GSO for QUIC emission on the backend side',
  ),
  'fe_cc_cubic_min_losses?': type('number.integer >= 1 | null').describe(
    'Number of lost packets needed for Cubic to consider a loss event on QUIC frontend connections',
  ),
  'fe_cc_hystart?': type("'enabled' | 'disabled'").describe(
    'Enables or disables the HyStart++ algorithm on QUIC frontend connections',
  ),
  'fe_cc_max_frame_loss?': type('number.integer | null').describe(
    'Number of times a single QUIC frame can be marked as lost before a frontend connection is closed',
  ),
  'fe_cc_max_win_size?': type('number.integer | null').describe(
    'Maximum congestion window size of a QUIC frontend connection',
  ),
  'fe_cc_reorder_ratio?': type('number.integer >= 0 & number.integer <= 100 | null').describe(
    'Ratio applied to the packet reordering threshold on QUIC frontend connections',
  ),
  'fe_max_idle_timeout?': type('number.integer >= 0 | null').describe(
    'QUIC max_idle_timeout transport parameter on the frontend side',
  ),
  'fe_sec_glitches_threshold?': type('number.integer | null').describe(
    'Automatically kill a QUIC frontend connection past a number of glitches',
  ),
  'fe_sec_retry_threshold?': type('number.integer | null').describe(
    'Number of half open connections past which QUIC Retry is enabled on all listeners',
  ),
  'fe_sock_per_conn?': type("'default-on' | 'force-off'").describe(
    'Whether QUIC frontend connections allocate a dedicated socket or share the listener one',
  ),
  'fe_stream_data_ratio?': type('number.integer >= 0 & number.integer <= 100 | null').describe(
    'Limit of the data bytes in flight per stream, as a percentage of the QUIC frontend stream rxbuf',
  ),
  'fe_stream_max_concurrent?': type('number.integer | null').describe(
    'Maximum number of concurrent bidirectional streams per QUIC frontend connection',
  ),
  'fe_stream_rxbuf?': type('number.integer | null').describe(
    'Limit of the data bytes in flight over a QUIC frontend connection',
  ),
  'fe_tx_pacing?': type("'enabled' | 'disabled'").describe(
    'Enables or disables pacing for QUIC emission on the frontend side',
  ),
  'fe_tx_udp_gso?': type("'enabled' | 'disabled'").describe(
    'Enables or disables UDP GSO for QUIC emission on the frontend side',
  ),
  'frontend_max_idle_timeout?': type('number.integer >= 0 | null').describe(
    'This field is deprecated in favor of fe_max_idle_timeout, which takes precedence when both are set, and will be removed in a future release',
  ),
  'frontend_max_streams_bidi?': type('number.integer | null').describe(
    'This field is deprecated in favor of fe_stream_max_concurrent, which takes precedence when both are set, and will be removed in a future release',
  ),
  'frontend_max_tx_memory?': type('number.integer | null').describe(
    'This field is deprecated in favor of mem_tx_max, which takes precedence when both are set, and will be removed in a future release',
  ),
  'frontend_stream_max_total?': type('number.integer | null').describe(
    'Maximum number of requests handled by a single QUIC frontend connection before graceful shutdown',
  ),
  'listen?': type("'enabled' | 'disabled'").describe(
    'Enables or disables the QUIC listeners, which are still created when disabled but do not receive datagrams',
  ),
  'max_frame_loss?': type('number.integer | null').describe(
    'This field is deprecated in favor of fe_cc_max_frame_loss, which takes precedence when both are set, and will be removed in a future release',
  ),
  'mem_tx_max?': type('number.integer | null').describe(
    'Maximum amount of memory usable by the QUIC stack for emission',
  ),
  'reorder_ratio?': type('number.integer >= 0 & number.integer <= 100 | null').describe(
    'This field is deprecated in favor of fe_cc_reorder_ratio, which takes precedence when both are set, and will be removed in a future release',
  ),
  'retry_threshold?': type('number.integer | null').describe(
    'This field is deprecated in favor of fe_sec_retry_threshold, which takes precedence when both are set, and will be removed in a future release',
  ),
  'sec_stateless_reset_rate?': type('number.integer | null').describe(
    'Maximum number of QUIC Stateless Reset packets emitted per second across all threads',
  ),
  'socket_owner?': type("'listener' | 'connection'").describe(
    'This field is deprecated in favor of fe_sock_per_conn, which takes precedence when both are set, and will be removed in a future release. The value connection maps to default-on and listener to force-off',
  ),
  'zero_copy_fwd_send?': type("'enabled' | 'disabled'").describe(
    'Enables or disables the zero-copy sends for the QUIC multiplexer',
  ),
}).configure({ ref: 'tune_quic_options' })

export type TuneQuicOptions = typeof TuneQuicOptionsSchema.infer

export const TuneSslOptionsSchema = type({
  'cachesize?': 'number.integer | null',
  'capture_buffer_size?': 'number.integer | null',
  'certificate_compression?': "'auto' | 'disabled'",
  'ctx_cache_size?': 'number.integer',
  'default_dh_param?': 'number.integer',
  'force_private_cache?': 'boolean',
  'hard_maxrecord?': 'number.integer >= 0 & number.integer <= 2147483647 | null',
  'keylog?': "'enabled' | 'disabled'",
  'lifetime?': 'number.integer >= 0 | null',
  'maxrecord?': 'number.integer | null',
  'ocsp_update_max_delay?': type('number.integer | null').describe(
    'SSL Maximum Interval Between Two Automatic Updates of the same OCSP Response',
  ),
  'ocsp_update_min_delay?': type('number.integer | null').describe(
    'SSL Minimum Interval Between Two Automatic Updates of the same OCSP Response',
  ),
}).configure({ ref: 'tune_ssl_options' })

export type TuneSslOptions = typeof TuneSslOptionsSchema.infer

export const TuneVarsOptionsSchema = type({
  'global_max_size?': 'number.integer | null',
  'proc_max_size?': 'number.integer | null',
  'reqres_max_size?': 'number.integer | null',
  'sess_max_size?': 'number.integer | null',
  'txn_max_size?': 'number.integer | null',
}).configure({ ref: 'tune_vars_options' })

export type TuneVarsOptions = typeof TuneVarsOptionsSchema.infer

export const TuneZlibOptionsSchema = type({
  'memlevel?': 'number.integer >= 1 & number.integer <= 9',
  'windowsize?': 'number.integer >= 8 & number.integer <= 15',
}).configure({ ref: 'tune_zlib_options' })

export type TuneZlibOptions = typeof TuneZlibOptionsSchema.infer

export const WurflOptionsSchema = type({
  'cache_size?': type('number.integer').describe('Sets the WURFL Useragent cache size'),
  'data_file?': type('string').describe('The path of the WURFL data file'),
  'information_list?': type('string').describe('A space-delimited list of WURFL capabilities'),
  'information_list_separator?': type('string').describe(
    'A char that will be used to separate values in a response header containing WURFL results',
  ),
  'patch_file?': type('string').describe('A list of WURFL patch file paths'),
}).configure({ ref: 'wurfl_options' })

export type WurflOptions = typeof WurflOptionsSchema.infer

export const GlobalBaseSchema = type({
  'chroot?': type('string').and(/^[^\s]+$/),
  'close_spread_time?': 'number.integer >= 0 | null',
  'cluster_secret?': 'string',
  'cpu_affinity?': type({
    affinity: "'per-core' | 'per-group' | 'auto' | 'per-thread' | 'per-ccx'",
    'argument?': type("'auto' | 'loose'").describe(
      'Optional argument used together with the per-group affinity.',
    ),
  }).describe(
    'Defines how threads are bound to cpus. Mirrors the HAProxy 3.4 cpu-affinity directive.\n',
  ),
  'cpu_maps?': type(type({ cpu_set: 'string', process: 'string' })).array(),
  'cpu_policy?':
    "'none' | 'efficiency' | 'first-usable-node' | 'group-by-2-ccx' | 'group-by-2-clusters' | 'group-by-3-ccx' | 'group-by-3-clusters' | 'group-by-4-ccx' | 'group-by-4-cluster' | 'group-by-ccx' | 'group-by-cluster' | 'performance' | 'resource'",
  'cpu_set?': type(
    type({
      directive:
        "'reset' | 'drop-cpu' | 'only-cpu' | 'drop-node' | 'only-node' | 'drop-cluster' | 'only-cluster' | 'drop-core' | 'only-core' | 'drop-thread' | 'only-thread'",
      'set?': 'string',
    }),
  ).array(),
  'daemon?': 'boolean',
  'debug_options?': DebugOptionsSchema,
  'default_path?': type({
    'path?': type('string').and(/^[^\s]+$/),
    type: "'current' | 'config' | 'parent' | 'origin'",
  }),
  'description?': type('string').describe('Text that describes the instance'),
  'device_atlas_options?': DeviceAtlasOptionsSchema,
  'dns_accept_family?': type('string').and(/^[^\s]+$/),
  'environment_options?': EnvironmentOptionsSchema,
  'expose_deprecated_directives?': 'boolean',
  'expose_experimental_directives?': 'boolean',
  'external_check?': 'boolean',
  'fifty_one_degrees_options?': FiftyOneDegreesOptionsSchema,
  'filter_api?': "'default' | 'downgrade-to-legacy'",
  'force_cfg_parser_pause?': type('number.integer >= 0 | null').describe(
    'Pause the configuration parser to simulate long reloads',
  ),
  'gid?': 'number.integer',
  'grace?': type('number.integer >= 0 | null').describe(
    'Defines a delay between SIGUSR1 and real soft-stop',
  ),
  'group?': type('string').and(/^[^\s]+$/),
  'h1_accept_payload_with_any_method?': 'boolean',
  'h1_case_adjust?': type(type({ from: 'string', to: 'string' })).array(),
  'h1_case_adjust_file?': 'string',
  'h1_do_not_close_on_insecure_transfer_encoding?': 'boolean',
  'h2_workaround_bogus_websocket_clients?': 'boolean',
  'hard_stop_after?': 'number.integer >= 0 | null',
  'harden?': type({
    'reject_privileged_ports?': type({
      'quic?': "'enabled' | 'disabled'",
      'tcp?': "'enabled' | 'disabled'",
    }),
  }),
  'http_client_options?': HttpClientOptionsSchema,
  'http_err_codes?': type(HttpCodesSchema)
    .array()
    .describe('Replace, reduce or extend the list of status codes that define an error'),
  'http_fail_codes?': type(HttpCodesSchema)
    .array()
    .describe('Replace, reduce or extend the list of status codes that define a failure'),
  'insecure_fork_wanted?': 'boolean',
  'insecure_setuid_wanted?': 'boolean',
  'jwt_options?': JwtOptionsSchema,
  'limited_quic?': 'boolean',
  'localpeer?': type('string').and(/^[^\s]+$/),
  'log_send_hostname?': type({
    enabled: "'enabled' | 'disabled'",
    'param?': type('string').and(/^[^\s]+$/),
  }),
  'log_tag?': type('string').and(/^[^\s]+$/),
  'lua_options?': LuaOptionsSchema,
  'master-worker?': 'boolean',
  'max_threads_per_group?': type('number.integer >= 1 | null').describe(
    'Defines the maximum number of threads in a thread group. The minimum value is\n1 and the maximum value is 64 on 64-bit systems (32 on 32-bit systems).\n',
  ),
  'metadata?': type({ '[string]': type({}) }),
  'mworker_max_reloads?': type('number.integer >= 0 | null').describe(
    'The number of times a worker can survive a reload',
  ),
  'nbthread?': 'number.integer',
  'no_quic?': type('boolean').describe('Disable the use of the QUIC protocol'),
  'node?': 'string',
  'numa_cpu_mapping?': "'enabled' | 'disabled'",
  'ocsp_update_options?': OcspUpdateOptionsSchema,
  'performance_options?': PerformanceOptionsSchema,
  'pidfile?': 'string',
  'pp2_never_send_local?': 'boolean',
  'prealloc_fd?': 'boolean',
  'runtime_apis?': type(
    type(BindParamsSchema).and(
      type({ address: type('string').and(/^[^\s]+$/), 'name?': type('string').and(/^[^\s]+$/) }),
    ),
  ).array(),
  'set_dumpable?': 'boolean',
  'set_var?': type(type({ expr: 'string', name: 'string' })).array(),
  'set_var_fmt?': type(type({ format: 'string', name: 'string' })).array(),
  'setcap?': type('string').and(/^[^\s]+$/),
  'shm_stats_file?': type('string')
    .and(/^[^\s]+$/)
    .describe('Shared Memory Statistics File (EXPERIMENTAL)'),
  'shm_stats_file_max_objects?': type('number.integer >= 0 | null').describe(
    'Maximum number of objects the shared memory used for shared counters will be able to store per thread group. (EXPERIMENTAL)',
  ),
  'ssl_options?': SslOptionsSchema,
  'stats_calculate_max_counters?': type("'enabled' | 'disabled'").describe(
    'Activates or deactivates the calculation of stats max counters.\nDefaults to enabled in HAProxy.\n',
  ),
  'stats_file?': 'string',
  'stats_maxconn?': 'number.integer | null',
  'stats_timeout?': 'number.integer >= 0 | null',
  'strict_limits?': 'boolean',
  'thread_group_lines?': type(type({ group: 'string', num_or_range: 'string' })).array(),
  'thread_groups?': 'number.integer',
  'tune_buffer_options?': TuneBufferOptionsSchema,
  'tune_lua_options?': TuneLuaOptionsSchema,
  'tune_options?': TuneOptionsSchema,
  'tune_quic_options?': TuneQuicOptionsSchema,
  'tune_ssl_options?': TuneSslOptionsSchema,
  'tune_vars_options?': TuneVarsOptionsSchema,
  'tune_zlib_options?': TuneZlibOptionsSchema,
  'uid?': 'number.integer',
  'ulimit_n?': 'number.integer',
  'user?': type('string').and(/^[^\s]+$/),
  'warn_blocked_traffic_after?': type('number.integer >= 1 | null').describe(
    'Delay after which a stuck task triggers a warning',
  ),
  'wurfl_options?': WurflOptionsSchema,
  '+': 'reject',
})
  .describe('HAProxy global configuration')
  .configure({ ref: 'global_base' })

export type GlobalBase = typeof GlobalBaseSchema.infer

export const GlobalSchema = type(GlobalBaseSchema)
  .and(type({ 'log_target_list?': LogTargetsSchema }))
  .describe('Frontend with all its children resources')
  .configure({ ref: 'global' })

export type Global = typeof GlobalSchema.infer

export const GroupSchema = type({
  'metadata?': type({ '[string]': type({}) }),
  name: type('string').and(/^[A-Za-z0-9-_.:${}"]+$/),
  'users?': 'string',
})
  .describe('HAProxy userlist group')
  .configure({ ref: 'group' })

export type Group = typeof GroupSchema.infer

export const GroupsSchema = type(GroupSchema)
  .array()
  .describe('HAProxy userlist groups array')
  .configure({ ref: 'groups' })

export type Groups = typeof GroupsSchema.infer

export const HealthSchema = type({ 'haproxy?': "'up' | 'down' | 'unknown'" }).configure({
  ref: 'health',
})

export type Health = typeof HealthSchema.infer

export const HealthCheckSchema = type({}).configure({ ref: 'health_check' })

export type HealthCheck = typeof HealthCheckSchema.infer

export const HealthChecksSchema = type(HealthCheckSchema)
  .array()
  .configure({ ref: 'health_checks' })

export type HealthChecks = typeof HealthChecksSchema.infer

export const HealthcheckBaseSchema = type({
  'httpchk_params?': HttpchkParamsSchema,
  'mysql_check_params?': MysqlCheckParamsSchema,
  name: type('string').and(/^[A-Za-z0-9-_.:]+$/),
  'pgsql_check_params?': PgsqlCheckParamsSchema,
  'smtpchk_params?': SmtpchkParamsSchema,
  'type?':
    "'httpchk' | 'ldap-check' | 'mysql-check' | 'pgsql-check' | 'redis-check' | 'smtpchk' | 'spop-check' | 'ssl-hello-chk' | 'tcp-check'",
})
  .describe("HealthCheck with all it's children resources")
  .configure({ ref: 'healthcheck_base' })

export type HealthcheckBase = typeof HealthcheckBaseSchema.infer

export const HealthcheckSchema = type(HealthcheckBaseSchema)
  .and(type({ 'http_check_list?': HttpChecksSchema, 'tcp_check_list?': TcpChecksSchema }))
  .describe("HealthCheck with all it's children resources")
  .configure({ ref: 'healthcheck' })

export type Healthcheck = typeof HealthcheckSchema.infer

export const HealthchecksSchema = type(HealthcheckSchema)
  .array()
  .describe('HAProxy healthchecks array')
  .configure({ ref: 'healthchecks' })

export type Healthchecks = typeof HealthchecksSchema.infer

export const HttpErrorsSectionSchema = type({
  error_files: type(ErrorfileSchema).array(),
  'metadata?': type({ '[string]': type({}) }),
  name: type('string').and(/^[A-Za-z0-9-_]+$/),
  '+': 'reject',
})
  .describe('A globally declared group of HTTP errors')
  .configure({ ref: 'http_errors_section' })

export type HttpErrorsSection = typeof HttpErrorsSectionSchema.infer

export const HttpErrorsSectionsSchema = type(HttpErrorsSectionSchema)
  .array()
  .describe('An array of HAProxy http-error sections')
  .configure({ ref: 'http_errors_sections' })

export type HttpErrorsSections = typeof HttpErrorsSectionsSchema.infer

export const HttpHardeningSchema = type({
  'all?': type("'on' | 'off'").describe('Enables or disables every hardening check.'),
  'all_delete?': type("'on' | 'off'").describe('Enables or disables every delete check.'),
  'all_reject?': type("'on' | 'off'").describe('Enables or disables every reject check.'),
  'delete_all_trailer_fields?': type("'on' | 'off'").describe('Deletes all trailer fields.'),
  'delete_underscore_in_header_name?': type("'on' | 'off'").describe(
    'Deletes header fields whose name contains an underscore.',
  ),
  'delete_underscore_in_trailer_name?': type("'on' | 'off'").describe(
    'Deletes trailer fields whose name contains an underscore.',
  ),
  'delete_unregistered_header_fields?': type("'on' | 'off'").describe(
    'Deletes unregistered header fields.',
  ),
  'delete_unregistered_trailer_fields?': type("'on' | 'off'").describe(
    'Deletes unregistered trailer fields.',
  ),
  'from?': type('string')
    .and(/^[A-Za-z0-9-_.:]+$/)
    .describe('Profile whose settings are copied when this profile is declared.'),
  'metadata?': type({ '[string]': type({}) }),
  name: type('string')
    .and(/^[A-Za-z0-9-_.:]+$/)
    .describe('Name of the HTTP hardening profile. The reserved name "auto" cannot be declared.'),
  'reject_content_length_leading_zero?': type("'on' | 'off'").describe(
    'Rejects a Content-Length value with a leading zero.',
  ),
  'reject_content_length_with_te?': type("'on' | 'off'").describe(
    'Rejects a message carrying both Content-Length and Transfer-Encoding.',
  ),
  'reject_ctl_in_header_trailer?': type("'on' | 'off'").describe(
    'Rejects control characters in header or trailer values.',
  ),
  'reject_duplicate_host_header?': type("'on' | 'off'").describe('Rejects duplicate Host headers.'),
  'reject_header_trailer_folding?': type("'on' | 'off'").describe(
    'Rejects folded header or trailer lines.',
  ),
  'reject_lowercase_method?': type("'on' | 'off'").describe(
    'Rejects methods containing lowercase characters.',
  ),
  'reject_underscore_in_header_name?': type("'on' | 'off'").describe(
    'Rejects header names containing an underscore.',
  ),
  'reject_underscore_in_trailer_name?': type("'on' | 'off'").describe(
    'Rejects trailer names containing an underscore.',
  ),
})
  .describe('Defines a named HTTP hardening profile.')
  .configure({ ref: 'http_hardening' })

export type HttpHardening = typeof HttpHardeningSchema.infer

export const HttpHardeningsSchema = type(HttpHardeningSchema)
  .array()
  .describe('List of HTTP hardening profiles')
  .configure({ ref: 'http_hardenings' })

export type HttpHardenings = typeof HttpHardeningsSchema.infer

export const InfoSchema = type({
  'api?': type({
    'build_date?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('HAProxy Dataplane API build date'),
    'version?': type('string').describe('HAProxy Dataplane API version string'),
  }),
  'system?': type({
    'cpu_info?': type({
      'model?': 'string',
      'num_cpus?': type('number.integer').describe('Number of logical CPUs'),
    }),
    'hostname?': type('string').describe('Hostname where the HAProxy is running'),
    'mem_info?': type({
      'dataplaneapi_memory?': 'number.integer',
      'free_memory?': 'number.integer',
      'total_memory?': 'number.integer',
    }),
    'os_string?': type('string').describe('OS string'),
    'time?': type('number.integer').describe('Current time in milliseconds since Epoch.'),
    'uptime?': type('number.integer | null').describe('System uptime'),
  }),
})
  .describe('General API, OS and hardware information')
  .configure({ ref: 'info' })

export type Info = typeof InfoSchema.infer

export const LogForwardBaseSchema = type({
  'assume-rfc6587-ntf?': 'boolean',
  'backlog?': 'number.integer | null',
  'dont-parse-log?': 'boolean',
  'host?': type("'append' | 'fill' | 'keep' | 'replace'").describe(
    'How the host field is handled when forwarding logs',
  ),
  'maxconn?': 'number.integer | null',
  'metadata?': type({ '[string]': type({}) }),
  name: type('string').and(/^[A-Za-z0-9-_.:]+$/),
  'timeout_client?': 'number.integer >= 0 & number.integer <= 2147483647 | null',
  '+': 'reject',
})
  .describe('HAProxy log forward configuration')
  .configure({ ref: 'log_forward_base' })

export type LogForwardBase = typeof LogForwardBaseSchema.infer

export const LogForwardSchema = type(LogForwardBaseSchema)
  .and(
    type({
      'binds?': type({ '[string]': BindSchema }),
      'dgram_binds?': type({ '[string]': DgramBindSchema }),
      'log_target_list?': LogTargetsSchema,
    }),
  )
  .describe('LogForward with all its children resources')
  .configure({ ref: 'log_forward' })

export type LogForward = typeof LogForwardSchema.infer

export const LogForwardsSchema = type(LogForwardSchema)
  .array()
  .describe('HAProxy log forwards array')
  .configure({ ref: 'log_forwards' })

export type LogForwards = typeof LogForwardsSchema.infer

export const LogProfileStepSchema = type({
  'drop?': type("'enabled' | 'disabled'").describe(
    'If enabled, no log shall be emitted for the given step.',
  ),
  'format?': type('string').describe(
    'Override "log-format" or "error-log-format" strings depending on the step.',
  ),
  'metadata?': type({ '[string]': type({}) }),
  'sd?': type('string').describe('Override the "log-format-sd" string.'),
  step: type(
    "'accept' | 'any' | 'close' | 'connect' | 'error' | 'request' | 'response' | 'http-req' | 'http-res' | 'http-after-res' | 'quic-init' | 'tcp-req-conn' | 'tcp-req-cont' | 'tcp-req-sess'",
  ).describe('Logging step name.'),
})
  .describe('Defines what to log for a given step.')
  .configure({ ref: 'log_profile_step' })

export type LogProfileStep = typeof LogProfileStepSchema.infer

export const LogProfileStepsSchema = type(LogProfileStepSchema)
  .array()
  .describe('List of steps where to override the logging.')
  .configure({ ref: 'log_profile_steps' })

export type LogProfileSteps = typeof LogProfileStepsSchema.infer

export const LogProfileSchema = type({
  'log_tag?': type('string').describe('Override syslog log tag set by other "log-tag" directives.'),
  'metadata?': type({ '[string]': type({}) }),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Name of the logging profile.'),
  'steps?': LogProfileStepsSchema,
})
  .describe('Defines a logging profile for one or more steps.')
  .configure({ ref: 'log_profile' })

export type LogProfile = typeof LogProfileSchema.infer

export const LogProfilesSchema = type(LogProfileSchema)
  .array()
  .describe('List of Logging Profiles')
  .configure({ ref: 'log_profiles' })

export type LogProfiles = typeof LogProfilesSchema.infer

export const LoggersSectionBaseSchema = type({
  'metadata?': type({ '[string]': type({}) }),
  name: type('string').and(/^[A-Za-z0-9-_.:]+$/),
  '+': 'reject',
})
  .describe(
    'A named group of log targets. It is referenced by name from the log\ntargets of other sections and from the do-log action.\n',
  )
  .configure({ ref: 'loggers_section_base' })

export type LoggersSectionBase = typeof LoggersSectionBaseSchema.infer

export const LoggersSectionSchema = type(LoggersSectionBaseSchema)
  .and(type({ 'log_target_list?': LogTargetsSchema }))
  .describe('Loggers section with all its children resources')
  .configure({ ref: 'loggers_section' })

export type LoggersSection = typeof LoggersSectionSchema.infer

export const LoggersSectionsSchema = type(LoggersSectionSchema)
  .array()
  .describe('HAProxy loggers sections array')
  .configure({ ref: 'loggers_sections' })

export type LoggersSections = typeof LoggersSectionsSchema.infer

export const MailerEntrySchema = type({
  address: type('string').and(/^\S+$/),
  'metadata?': type({ '[string]': type({}) }),
  name: type('string').and(/^[A-Za-z0-9-_${}"]+$/),
  port: 'number.integer >= 1 & number.integer <= 65535',
})
  .describe('Mailer entry of a Mailers section')
  .configure({ ref: 'mailer_entry' })

export type MailerEntry = typeof MailerEntrySchema.infer

export const MailerEntriesSchema = type(MailerEntrySchema)
  .array()
  .describe('HAProxy mailer entries')
  .configure({ ref: 'mailer_entries' })

export type MailerEntries = typeof MailerEntriesSchema.infer

export const MailersSectionBaseSchema = type({
  'metadata?': type({ '[string]': type({}) }),
  name: type('string').and(/^[A-Za-z0-9-_]+$/),
  'timeout?': type('number.integer >= 0 | null').describe(
    'Timeout to send an email in milliseconds',
  ),
  '+': 'reject',
})
  .describe('A list of SMTP servers used by HAProxy to send emails.')
  .configure({ ref: 'mailers_section_base' })

export type MailersSectionBase = typeof MailersSectionBaseSchema.infer

export const MailersSectionSchema = type(MailersSectionBaseSchema)
  .and(type({ 'mailer_entries?': type({ '[string]': MailerEntrySchema }) }))
  .describe('MailersSection with all its children resources')
  .configure({ ref: 'mailers_section' })

export type MailersSection = typeof MailersSectionSchema.infer

export const MailersSectionsSchema = type(MailersSectionSchema)
  .array()
  .describe('HAProxy mailers_section array')
  .configure({ ref: 'mailers_sections' })

export type MailersSections = typeof MailersSectionsSchema.infer

export const MapSchema = type({
  'description?': 'string',
  'file?': 'string',
  'id?': 'string',
  'size?': type('number.integer | null').describe('File size in bytes.'),
  'storage_name?': 'string',
})
  .describe('Map File')
  .configure({ ref: 'map' })

export type Map = typeof MapSchema.infer

export const MapEntrySchema = type({ 'id?': 'string', 'key?': 'string', 'value?': 'string' })
  .describe('One Map Entry')
  .configure({ ref: 'map_entry' })

export type MapEntry = typeof MapEntrySchema.infer

export const MapEntriesSchema = type(MapEntrySchema)
  .array()
  .describe('Entries of one runtime map')
  .configure({ ref: 'map_entries' })

export type MapEntries = typeof MapEntriesSchema.infer

export const MapsSchema = type(MapSchema)
  .array()
  .describe('Array of runtime map files')
  .configure({ ref: 'maps' })

export type Maps = typeof MapsSchema.infer

export const NameserverSchema = type({
  address: type('string').and(/^[^\s]+$/),
  'metadata?': type({ '[string]': type({}) }),
  name: type('string').and(/^[A-Za-z0-9-_.:${}"]+$/),
  'port?': 'number.integer >= 1 & number.integer <= 65535 | null',
})
  .describe('Nameserver used in Runtime DNS configuration')
  .configure({ ref: 'nameserver' })

export type Nameserver = typeof NameserverSchema.infer

export const NameserversSchema = type(NameserverSchema)
  .array()
  .describe('Nameservers array')
  .configure({ ref: 'nameservers' })

export type Nameservers = typeof NameserversSchema.infer

export const NativeStatStatsSchema = type({
  'act?': 'number.integer | null',
  'addr?': 'string',
  'agent_code?': 'number.integer | null',
  'agent_desc?': 'string',
  'agent_duration?': 'number.integer | null',
  'agent_fall?': 'number.integer | null',
  'agent_health?': 'number.integer | null',
  'agent_rise?': 'number.integer | null',
  'agent_status?': "'UNK' | 'INI' | 'SOCKERR' | 'L4OK' | 'L4TOUT' | 'L4CON' | 'L7OK' | 'L7STS'",
  'algo?': 'string',
  'bck?': 'number.integer | null',
  'bin?': 'number.integer | null',
  'bout?': 'number.integer | null',
  'check_code?': 'number.integer | null',
  'check_desc?': 'string',
  'check_duration?': 'number.integer | null',
  'check_fall?': 'number.integer | null',
  'check_health?': 'number.integer | null',
  'check_rise?': 'number.integer | null',
  'check_status?':
    "'UNK' | 'INI' | 'SOCKERR' | 'L4OK' | 'L4TOUT' | 'L4CON' | 'L6OK' | 'L6TOUT' | 'L6RSP' | 'L7OK' | 'L7OKC' | 'L7TOUT' | 'L7RSP' | 'L7STS'",
  'chkdown?': 'number.integer | null',
  'chkfail?': 'number.integer | null',
  'cli_abrt?': 'number.integer | null',
  'comp_byp?': 'number.integer | null',
  'comp_in?': 'number.integer | null',
  'comp_out?': 'number.integer | null',
  'comp_rsp?': 'number.integer | null',
  'conn_rate?': 'number.integer | null',
  'conn_rate_max?': 'number.integer | null',
  'conn_tot?': 'number.integer | null',
  'cookie?': 'string',
  'ctime?': 'number.integer | null',
  'dcon?': 'number.integer | null',
  'downtime?': 'number.integer | null',
  'dreq?': 'number.integer | null',
  'dresp?': 'number.integer | null',
  'dses?': 'number.integer | null',
  'econ?': 'number.integer | null',
  'ereq?': 'number.integer | null',
  'eresp?': 'number.integer | null',
  'hanafail?': 'string',
  'hrsp_1xx?': 'number.integer | null',
  'hrsp_2xx?': 'number.integer | null',
  'hrsp_3xx?': 'number.integer | null',
  'hrsp_4xx?': 'number.integer | null',
  'hrsp_5xx?': 'number.integer | null',
  'hrsp_other?': 'number.integer | null',
  'iid?': 'number.integer | null',
  'intercepted?': 'number.integer | null',
  'last_agt?': 'string | null',
  'last_chk?': 'string | null',
  'lastchg?': 'number.integer | null',
  'lastsess?': 'number.integer | null',
  'lbtot?': 'number.integer | null',
  'mode?': "'tcp' | 'http' | 'health' | 'unknown'",
  'pid?': 'number.integer | null',
  'qcur?': 'number.integer | null',
  'qlimit?': 'number.integer | null',
  'qmax?': 'number.integer | null',
  'qtime?': 'number.integer | null',
  'rate?': 'number.integer | null',
  'rate_lim?': 'number.integer | null',
  'rate_max?': 'number.integer | null',
  'req_rate?': 'number.integer | null',
  'req_rate_max?': 'number.integer | null',
  'req_tot?': 'number.integer | null',
  'rtime?': 'number.integer | null',
  'scur?': 'number.integer | null',
  'sid?': 'number.integer | null',
  'slim?': 'number.integer | null',
  'smax?': 'number.integer | null',
  'srv_abrt?': 'number.integer | null',
  'status?': "'UP' | 'DOWN' | 'NOLB' | 'MAINT' | 'no check'",
  'stot?': 'number.integer | null',
  'throttle?': 'number.integer | null',
  'tracked?': 'string',
  'ttime?': 'number.integer | null',
  'weight?': 'number.integer | null',
  'wredis?': 'number.integer | null',
  'wretr?': 'number.integer | null',
}).configure({ ref: 'native_stat_stats' })

export type NativeStatStats = typeof NativeStatStatsSchema.infer

export const NativeStatSchema = type({
  'backend_name?': 'string',
  'name?': 'string',
  'stats?': NativeStatStatsSchema,
  'type?': "'backend' | 'server' | 'frontend'",
})
  .describe('Current stats for one object.')
  .configure({ ref: 'native_stat' })

export type NativeStat = typeof NativeStatSchema.infer

export const NativeStatsSchema = type({
  'error?': 'string',
  'runtimeAPI?': 'string',
  'stats?': type(NativeStatSchema).array(),
})
  .describe('HAProxy stats array')
  .configure({ ref: 'native_stats' })

export type NativeStats = typeof NativeStatsSchema.infer

export const PeerEntrySchema = type({
  address: type('string').and(/^[^\s]+$/),
  'metadata?': type({ '[string]': type({}) }),
  name: type('string').and(/^[A-Za-z0-9-_.:${}"]+$/),
  port: 'number.integer >= 1 & number.integer <= 65535 | null',
  'shard?': 'number.integer',
})
  .describe('Peer Entry from peers table')
  .configure({ ref: 'peer_entry' })

export type PeerEntry = typeof PeerEntrySchema.infer

export const PeerEntriesSchema = type(PeerEntrySchema)
  .array()
  .describe('HAProxy peer entries array')
  .configure({ ref: 'peer_entries' })

export type PeerEntries = typeof PeerEntriesSchema.infer

export const PeerSectionBaseSchema = type({
  'default_bind?': DefaultBindSchema,
  'default_server?': DefaultServerSchema,
  'disabled?': 'boolean',
  'enabled?': 'boolean',
  'metadata?': type({ '[string]': type({}) }),
  name: type('string').and(/^[A-Za-z0-9-_.:]+$/),
  'shards?': type('number.integer').describe(
    'In some configurations, one would like to distribute the stick-table contents\nto some peers in place of sending all the stick-table contents to each peer\ndeclared in the "peers" section. In such cases, "shards" specifies the\nnumber of peer involved in this stick-table contents distribution.',
  ),
  '+': 'reject',
})
  .describe('HAProxy peer_section configuration')
  .configure({ ref: 'peer_section_base' })

export type PeerSectionBase = typeof PeerSectionBaseSchema.infer

export const TableSchema = type({
  'expire?': type(type('string').and(/^\d+(ms|s|m|h|d)?$/)).or('null'),
  'metadata?': type({ '[string]': type({}) }),
  name: 'string',
  'no_purge?': 'boolean',
  'recv_only?': 'boolean',
  'size?': type('string').and(/^\d+(k|K|m|M|g|G)?$/),
  'store?': 'string',
  'type?': "'ip' | 'integer' | 'string' | 'binary'",
  'type_len?': 'number.integer | null',
  'write_to?': 'string | null',
}).configure({ ref: 'table' })

export type Table = typeof TableSchema.infer

export const PeerSectionSchema = type(PeerSectionBaseSchema)
  .and(
    type({
      'binds?': type({ '[string]': BindSchema }),
      'log_target_list?': LogTargetsSchema,
      'peer_entries?': type({ '[string]': PeerEntrySchema }),
      'servers?': type({ '[string]': ServerSchema }),
      'tables?': type({ '[string]': TableSchema }),
    }),
  )
  .describe('Peer Section with all its children resources')
  .configure({ ref: 'peer_section' })

export type PeerSection = typeof PeerSectionSchema.infer

export const PeerSectionsSchema = type(PeerSectionSchema)
  .array()
  .describe('HAProxy peer_section array')
  .configure({ ref: 'peer_sections' })

export type PeerSections = typeof PeerSectionsSchema.infer

export const ProcessInfoItemSchema = type({
  'active_peers?': 'number.integer | null',
  'busy_polling?': 'number.integer | null',
  'bytes_out_rate?': 'number.integer | null',
  'compress_bps_in?': 'number.integer | null',
  'compress_bps_out?': 'number.integer | null',
  'compress_bps_rate_lim?': 'number.integer | null',
  'conn_rate?': 'number.integer | null',
  'conn_rate_limit?': 'number.integer | null',
  'connected_peers?': 'number.integer | null',
  'cum_conns?': 'number.integer | null',
  'cum_req?': 'number.integer | null',
  'cum_ssl_conns?': 'number.integer | null',
  'curr_conns?': 'number.integer | null',
  'curr_ssl_conns?': 'number.integer | null',
  'dropped_logs?': 'number.integer | null',
  'failed_resolutions?': 'number.integer | null',
  'hard_max_conn?': 'number.integer | null',
  'idle_pct?': 'number.integer | null',
  'jobs?': 'number.integer | null',
  'listeners?': 'number.integer | null',
  'max_conn?': 'number.integer | null',
  'max_conn_rate?': 'number.integer | null',
  'max_pipes?': 'number.integer | null',
  'max_sess_rate?': 'number.integer | null',
  'max_sock?': 'number.integer | null',
  'max_ssl_conns?': 'number.integer | null',
  'max_ssl_rate?': 'number.integer | null',
  'max_zlib_mem_usage?': 'number.integer | null',
  'mem_max_mb?': 'number.integer | null',
  'nbthread?': type('number.integer | null').describe('Number of threads'),
  'node?': 'string',
  'pid?': type('number.integer | null').describe('Process id of the replying worker process'),
  'pipes_free?': 'number.integer | null',
  'pipes_used?': 'number.integer | null',
  'pool_alloc_mb?': 'number.integer | null',
  'pool_failed?': 'number.integer | null',
  'pool_used_mb?': 'number.integer | null',
  'process_num?': type('number.integer | null').describe('Process number'),
  'processes?': type('number.integer | null').describe('Number of spawned processes'),
  'release_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('HAProxy version release date'),
  'run_queue?': 'number.integer | null',
  'sess_rate?': 'number.integer | null',
  'sess_rate_limit?': 'number.integer | null',
  'ssl_backend_key_rate?': 'number.integer | null',
  'ssl_backend_max_key_rate?': 'number.integer | null',
  'ssl_cache_lookups?': 'number.integer | null',
  'ssl_cache_misses?': 'number.integer | null',
  'ssl_frontend_key_rate?': 'number.integer | null',
  'ssl_frontend_max_key_rate?': 'number.integer | null',
  'ssl_frontend_session_reuse?': 'number.integer | null',
  'ssl_rate?': 'number.integer | null',
  'ssl_rate_limit?': 'number.integer | null',
  'stopping?': 'number.integer | null',
  'tasks?': 'number.integer | null',
  'total_bytes_out?': 'number.integer | null',
  'ulimit_n?': 'number.integer | null',
  'unstoppable?': 'number.integer | null',
  'uptime?': type('number.integer | null').describe('HAProxy uptime in s'),
  'version?': type('string').describe('HAProxy version string'),
  'zlib_mem_usage?': 'number.integer | null',
}).configure({ ref: 'process_info_item' })

export type ProcessInfoItem = typeof ProcessInfoItemSchema.infer

export const ProcessInfoSchema = type({
  'error?': 'string',
  'info?': ProcessInfoItemSchema,
  'runtimeAPI?': 'string',
})
  .describe('General HAProxy process information')
  .configure({ ref: 'process_info' })

export type ProcessInfo = typeof ProcessInfoSchema.infer

export const ProfilingSchema = type({
  'memory?': type("'on' | 'off'").describe(
    'Memory usage profiling mode ("set profiling memory {on|off}"). Reported as "off" when HAProxy was built without USE_MEMORY_PROFILING.',
  ),
  'tasks?': type("'on' | 'off' | 'auto'").describe(
    'Per-task CPU profiling mode ("set profiling tasks {on|auto|off}").',
  ),
  'tasks_active?': type('boolean').describe(
    'Whether per-task CPU profiling is currently collecting data. True for "on", and for "auto" once HAProxy has automatically enabled it.',
  ),
})
  .describe('HAProxy runtime profiling state, as reported by "show profiling status".')
  .configure({ ref: 'profiling' })

export type Profiling = typeof ProfilingSchema.infer

export const ReloadSchema = type({
  'id?': type('string').and(/^\d{4}-\d{2}-\d{2}-\d+$/),
  'reload_timestamp?': 'number.integer',
  'response?': 'string',
  'status?': "'failed' | 'in_progress' | 'succeeded'",
})
  .describe('HAProxy reload')
  .configure({ ref: 'reload' })

export type Reload = typeof ReloadSchema.infer

export const ReloadsSchema = type(ReloadSchema)
  .array()
  .describe('HAProxy reloads array')
  .configure({ ref: 'reloads' })

export type Reloads = typeof ReloadsSchema.infer

export const ResolverBaseSchema = type({
  'accepted_payload_size?': 'number.integer >= 512 & number.integer <= 8192',
  'hold_nx?': 'number.integer >= 0 | null',
  'hold_obsolete?': 'number.integer >= 0 | null',
  'hold_other?': 'number.integer >= 0 | null',
  'hold_refused?': 'number.integer >= 0 | null',
  'hold_timeout?': 'number.integer >= 0 | null',
  'hold_valid?': 'number.integer >= 0 | null',
  'metadata?': type({ '[string]': type({}) }),
  name: type('string').and(/^[A-Za-z0-9-_.:]+$/),
  'parse-resolv-conf?': 'boolean',
  'resolve_retries?': 'number.integer >= 1',
  'timeout_resolve?': 'number.integer >= 0',
  'timeout_retry?': 'number.integer >= 0',
})
  .describe('Runtime DNS configuration')
  .configure({ ref: 'resolver_base' })

export type ResolverBase = typeof ResolverBaseSchema.infer

export const ResolverSchema = type(ResolverBaseSchema)
  .and(type({ 'nameservers?': type({ '[string]': NameserverSchema }) }))
  .describe('Resolver with all its children resources')
  .configure({ ref: 'resolver' })

export type Resolver = typeof ResolverSchema.infer

export const ResolversSchema = type(ResolverSchema)
  .array()
  .describe('HAProxy resolvers array')
  .configure({ ref: 'resolvers' })

export type Resolvers = typeof ResolversSchema.infer

export const RingBaseSchema = type({
  'backing_file?': type('string').describe('Optional file used to persist the ring buffer'),
  'description?': type('string').describe(
    'The description is an optional description string of the ring',
  ),
  'format?': type(
    "'iso' | 'local' | 'raw' | 'rfc3164' | 'rfc5424' | 'short' | 'priority' | 'timed'",
  ).describe('Format used to store events into the ring buffer'),
  'maxlen?': type('number.integer | null').describe(
    'The maximum length of an event message stored into the ring',
  ),
  'metadata?': type({ '[string]': type({}) }),
  name: type('string').and(/^[A-Za-z0-9-_.:]+$/),
  'size?': type('number.integer >= 0 | null').describe(
    'Optional size in bytes for the ring-buffer',
  ),
  'timeout_connect?': 'number.integer >= 0 | null',
  'timeout_server?': 'number.integer >= 0 | null',
  '+': 'reject',
})
  .describe('HAProxy ring configuration')
  .configure({ ref: 'ring_base' })

export type RingBase = typeof RingBaseSchema.infer

export const RingSchema = type(RingBaseSchema)
  .and(type({ 'servers?': type({ '[string]': ServerSchema }) }))
  .describe('Ring with all its children resources')
  .configure({ ref: 'ring' })

export type Ring = typeof RingSchema.infer

export const RingsSchema = type(RingSchema)
  .array()
  .describe('HAProxy rings array')
  .configure({ ref: 'rings' })

export type Rings = typeof RingsSchema.infer

export const RuntimeAddServerSchema = type({
  'address?': type('string').and(/^[^\s]+$/),
  'agent-addr?': type('string').and(/^[^\s]+$/),
  'agent-check?': "'enabled' | 'disabled'",
  'agent-inter?': 'number.integer >= 0 | null',
  'agent-port?': 'number.integer >= 1 & number.integer <= 65535 | null',
  'agent-send?': 'string',
  'allow_0rtt?': 'boolean',
  'alpn?': type('string').and(/^[^\s]+$/),
  'backup?': "'enabled' | 'disabled'",
  'check?': "'enabled' | 'disabled'",
  'check-send-proxy?': "'enabled' | 'disabled'",
  'check-sni?': type('string').and(/^[^\s]+$/),
  'check-ssl?': "'enabled' | 'disabled'",
  'check_alpn?': type('string').and(/^[^\s]+$/),
  'check_proto?': type('string').and(/^[^\s]+$/),
  'check_via_socks4?': "'enabled' | 'disabled'",
  'ciphers?': 'string',
  'ciphersuites?': 'string',
  'crl_file?': 'string',
  'downinter?': 'number.integer >= 0 | null',
  'error_limit?': 'number.integer | null',
  'fall?': 'number.integer | null',
  'fastinter?': 'number.integer >= 0 | null',
  'force_sslv3?': "'enabled' | 'disabled'",
  'force_tlsv10?': "'enabled' | 'disabled'",
  'force_tlsv11?': "'enabled' | 'disabled'",
  'force_tlsv12?': "'enabled' | 'disabled'",
  'force_tlsv13?': "'enabled' | 'disabled'",
  'health_check_address?': type('string').and(/^[^\s]+$/),
  'health_check_port?': 'number.integer >= 1 & number.integer <= 65535 | null',
  'id?': 'string',
  'inter?': 'number.integer >= 0 | null',
  'maintenance?': "'enabled' | 'disabled'",
  'maxconn?': 'number.integer | null',
  'maxqueue?': 'number.integer | null',
  'minconn?': 'number.integer | null',
  'name?': 'string',
  'no_sslv3?': "'enabled' | 'disabled'",
  'no_tlsv10?': "'enabled' | 'disabled'",
  'no_tlsv11?': "'enabled' | 'disabled'",
  'no_tlsv12?': "'enabled' | 'disabled'",
  'no_tlsv13?': "'enabled' | 'disabled'",
  'npn?': 'string',
  'observe?': "'layer4' | 'layer7'",
  'on-error?': "'fastinter' | 'fail-check' | 'sudden-death' | 'mark-down'",
  'on-marked-down?': "'shutdown-sessions'",
  'on-marked-up?': "'shutdown-backup-sessions'",
  'pool_low_conn?': 'number.integer | null',
  'pool_max_conn?': 'number.integer | null',
  'pool_purge_delay?': 'number.integer >= 0 | null',
  'port?': 'number.integer >= 1 & number.integer <= 65535 | null',
  'proto?': type('string').and(/^[^\s]+$/),
  'proxy-v2-options?': type(
    "'authority' | 'cert-cn' | 'cert-key' | 'cert-sig' | 'crc32c' | 'ssl' | 'ssl-cipher' | 'unique-id'",
  ).array(),
  'rise?': 'number.integer | null',
  'send-proxy?': "'enabled' | 'disabled'",
  'send-proxy-v2?': "'enabled' | 'disabled'",
  'send_proxy_v2_ssl?': "'enabled' | 'disabled'",
  'send_proxy_v2_ssl_cn?': "'enabled' | 'disabled'",
  'slowstart?': 'number.integer >= 0 | null',
  'sni?': type('string').and(/^[^\s]+$/),
  'source?': 'string',
  'ssl?': "'enabled' | 'disabled'",
  'ssl_cafile?': type('string').and(/^[^\s]+$/),
  'ssl_certificate?': type('string').and(/^[^\s]+$/),
  'ssl_max_ver?': "'SSLv3' | 'TLSv1.0' | 'TLSv1.1' | 'TLSv1.2' | 'TLSv1.3'",
  'ssl_min_ver?': "'SSLv3' | 'TLSv1.0' | 'TLSv1.1' | 'TLSv1.2' | 'TLSv1.3'",
  'ssl_reuse?': "'enabled' | 'disabled'",
  'tfo?': "'enabled' | 'disabled'",
  'tls_tickets?': "'enabled' | 'disabled'",
  'track?': 'string',
  'verify?': "'none' | 'required'",
  'verifyhost?': 'string',
  'weight?': 'number.integer | null',
  'ws?': "'auto' | 'h1' | 'h2'",
})
  .describe("Settable properties when adding a new server using HAProxy's runtime.")
  .configure({ ref: 'runtime_add_server' })

export type RuntimeAddServer = typeof RuntimeAddServerSchema.infer

export const RuntimeServerSchema = type({
  'address?': type('string').and(/^[^\s]+$/),
  'admin_state?': "'ready' | 'maint' | 'drain'",
  'agent_addr?': 'string',
  'agent_port?': 'number.integer >= 0 & number.integer <= 65535 | null',
  'agent_state?': 'number.integer | null',
  'backend_forced_id?': 'number.integer | null',
  'backend_id?': 'number.integer | null',
  'backend_name?': 'string',
  'check_addr?': 'string',
  'check_health?': 'number.integer | null',
  'check_port?': 'number.integer >= 0 & number.integer <= 65535 | null',
  'check_result?': 'number.integer | null',
  'check_state?': 'number.integer | null',
  'check_status?': 'number.integer | null',
  'forced_id?': 'number.integer | null',
  'fqdn?': 'string',
  'id?': 'string',
  'iweight?': 'number.integer | null',
  'last_time_change?': 'number.integer | null',
  'name?': 'string',
  'operational_state?': "'up' | 'down' | 'stopping'",
  'port?': 'number.integer >= 1 & number.integer <= 65535 | null',
  'srvrecord?': 'string',
  'use_ssl?': 'boolean',
  'uweight?': 'number.integer | null',
  'weight?': 'number.integer | null',
})
  .describe('Runtime transient server properties')
  .configure({ ref: 'runtime_server' })

export type RuntimeServer = typeof RuntimeServerSchema.infer

export const RuntimeServersSchema = type(RuntimeServerSchema)
  .array()
  .describe('HAProxy runtime servers array')
  .configure({ ref: 'runtime_servers' })

export type RuntimeServers = typeof RuntimeServersSchema.infer

export const ServerTemplatesSchema = type(ServerTemplateSchema)
  .array()
  .describe('HAProxy backend server templates array')
  .configure({ ref: 'server_templates' })

export type ServerTemplates = typeof ServerTemplatesSchema.infer

export const ServersSchema = type(ServerSchema)
  .array()
  .describe('HAProxy backend servers array')
  .configure({ ref: 'servers' })

export type Servers = typeof ServersSchema.infer

export const SiteSchema = type({
  'farms?': type(
    type({
      'balance?': BalanceSchema,
      'cond?': "'if' | 'unless'",
      'cond_test?': 'string',
      'forwardfor?': ForwardforSchema,
      'mode?': "'http' | 'tcp'",
      name: type('string').and(/^[A-Za-z0-9-_.:]+$/),
      'servers?': type(ServerSchema).array(),
      use_as: "'default' | 'conditional'",
    }),
  ).array(),
  name: type('string').and(/^[A-Za-z0-9-_.:]+$/),
  'service?': type({
    'http_connection_mode?':
      "'http-tunnel' | 'httpclose' | 'forced-close' | 'http-server-close' | 'http-keep-alive'",
    'listeners?': type(BindSchema).array(),
    'maxconn?': 'number.integer | null',
    'mode?': "'http' | 'tcp'",
  }),
  '+': 'reject',
})
  .describe(
    'Site configuration. Sites are considered as one service and all farms connected to that service.\nFarms are connected to service using use-backend and default_backend directives. Sites let you\nconfigure simple HAProxy configurations, for more advanced options use /haproxy/configuration\nendpoints.\n',
  )
  .configure({ ref: 'site' })

export type Site = typeof SiteSchema.infer

export const SitesSchema = type(SiteSchema)
  .array()
  .describe(
    'Sites array. Sites are considered as one service and all farms connected to that service.\nFarms are connected to service using use-backend and default_backend directives. Sites let you\nconfigure simple HAProxy configurations, for more advanced options use /haproxy/configuration\nendpoints.\n',
  )
  .configure({ ref: 'sites' })

export type Sites = typeof SitesSchema.infer

export const SpoeAgentSchema = type({
  'async?': "'enabled' | 'disabled'",
  'continue-on-error?': "'enabled'",
  'dontlog-normal?': "'enabled' | 'disabled'",
  'engine-name?': 'string',
  'force-set-var?': "'enabled'",
  'groups?': 'string',
  'hello_timeout?': 'number.integer',
  'idle_timeout?': 'number.integer',
  'log?': LogTargetsSchema,
  'max-frame-size?': 'number.integer',
  'max-waiting-frames?': 'number.integer',
  'maxconnrate?': 'number.integer',
  'maxerrrate?': 'number.integer',
  'messages?': 'string',
  name: 'string',
  'option_set-on-error?': type('string').and(/^[A-Za-z0-9-_.]+$/),
  'option_set-process-time?': type('string').and(/^[A-Za-z0-9-_.]+$/),
  'option_set-total-time?': type('string').and(/^[A-Za-z0-9-_.]+$/),
  'option_var-prefix?': type('string').and(/^[A-Za-z0-9-_.]+$/),
  'pipelining?': "'enabled' | 'disabled'",
  'processing_timeout?': 'number.integer',
  'register-var-names?': 'string',
  'send-frag-payload?': "'enabled' | 'disabled'",
  'use-backend?': 'string',
})
  .describe('SPOE agent configuration')
  .configure({ ref: 'spoe_agent' })

export type SpoeAgent = typeof SpoeAgentSchema.infer

export const SpoeAgentsSchema = type(SpoeAgentSchema)
  .array()
  .describe('SPOE Agents of one scope in SPOE file')
  .configure({ ref: 'spoe_agents' })

export type SpoeAgents = typeof SpoeAgentsSchema.infer

export const SpoeFilesSchema = type('string[]')
  .describe('SPOE files')
  .configure({ ref: 'spoe_files' })

export type SpoeFiles = typeof SpoeFilesSchema.infer

export const SpoeGroupSchema = type({ 'messages?': 'string', name: 'string' })
  .describe('SPOE group section configuration')
  .configure({ ref: 'spoe_group' })

export type SpoeGroup = typeof SpoeGroupSchema.infer

export const SpoeGroupsSchema = type(SpoeGroupSchema)
  .array()
  .describe('SPOE Groups of one scope in SPOE file')
  .configure({ ref: 'spoe_groups' })

export type SpoeGroups = typeof SpoeGroupsSchema.infer

export const SpoeMessageSchema = type({
  'acl?': AclsSchema,
  'args?': 'string',
  'event?': type({
    'cond?': "'if' | 'unless'",
    'cond_test?': 'string',
    name: "'on-backend-http-request' | 'on-backend-tcp-request' | 'on-client-session' | 'on-frontend-http-request' | 'on-frontend-tcp-request' | 'on-http-response' | 'on-server-session' | 'on-tcp-response'",
  }),
  name: 'string',
})
  .describe('SPOE message section configuration')
  .configure({ ref: 'spoe_message' })

export type SpoeMessage = typeof SpoeMessageSchema.infer

export const SpoeMessagesSchema = type(SpoeMessageSchema)
  .array()
  .describe('SPOE Messages of one scope in SPOE file')
  .configure({ ref: 'spoe_messages' })

export type SpoeMessages = typeof SpoeMessagesSchema.infer

export const SpoeScopeSchema = type('string')
  .describe('SPOE scope name')
  .configure({ ref: 'spoe_scope' })

export type SpoeScope = typeof SpoeScopeSchema.infer

export const SpoeScopesSchema = type(SpoeScopeSchema)
  .array()
  .describe('All SPOE Scopes')
  .configure({ ref: 'spoe_scopes' })

export type SpoeScopes = typeof SpoeScopesSchema.infer

export const SpoeTransactionSchema = type({
  '_version?': 'number.integer',
  'id?': type('string').and(/^[^\s]+$/),
  'status?': "'failed' | 'in_progress' | 'success'",
})
  .describe('SPOE configuration transaction')
  .configure({ ref: 'spoe_transaction' })

export type SpoeTransaction = typeof SpoeTransactionSchema.infer

export const SpoeTransactionsSchema = type(SpoeTransactionSchema)
  .array()
  .describe('SPOE Configuration transactions array')
  .configure({ ref: 'spoe_transactions' })

export type SpoeTransactions = typeof SpoeTransactionsSchema.infer

export const SslCaFileSchema = type({
  'count?': 'string',
  'file?': 'string',
  'storage_name?': 'string',
})
  .describe('A file containing one or more SSL/TLS certificates and keys')
  .configure({ ref: 'ssl_ca_file' })

export type SslCaFile = typeof SslCaFileSchema.infer

export const SslCaFilesSchema = type(SslCaFileSchema)
  .array()
  .describe('Array of SSL CA files')
  .configure({ ref: 'ssl_ca_files' })

export type SslCaFiles = typeof SslCaFilesSchema.infer

export const SslCertificateSchema = type({
  'algorithm?': 'string',
  'authority_key_id?': 'string',
  'chain_issuer?': 'string',
  'chain_subject?': 'string',
  'description?': 'string',
  'domains?': 'string',
  'file?': 'string',
  'ip_addresses?': 'string',
  'issuers?': 'string',
  'not_after?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'not_before?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'serial?': 'string',
  'sha1_finger_print?': 'string',
  'sha256_finger_print?': 'string',
  'size?': type('number.integer | null').describe('File size in bytes.'),
  'status?': type('string').describe('Only set when using the runtime API.'),
  'storage_name?': 'string',
  'subject?': 'string',
  'subject_alternative_names?': 'string',
  'subject_key_id?': 'string',
})
  .describe('A file containing one or more SSL/TLS certificates and keys')
  .configure({ ref: 'ssl_certificate' })

export type SslCertificate = typeof SslCertificateSchema.infer

export const SslCertificateIdSchema = type({
  'certificate_id?': type({
    'hash_algorithm?': 'string',
    'issuer_key_hash?': 'string',
    'issuer_name_hash?': 'string',
    'serial_number?': 'string',
  }),
  'certificate_id_key?': 'string',
  'certificate_path?': 'string',
})
  .describe('SSL Certificate ID')
  .configure({ ref: 'ssl_certificate_id' })

export type SslCertificateId = typeof SslCertificateIdSchema.infer

export const SslCertificatesSchema = type(SslCertificateSchema)
  .array()
  .describe('Array of ssl certificate files')
  .configure({ ref: 'ssl_certificates' })

export type SslCertificates = typeof SslCertificatesSchema.infer

export const SslCrlSchema = type({
  'description?': 'string',
  'file?': 'string',
  'storage_name?': 'string',
})
  .describe('A file containing one or more SSL/TLS CRLs')
  .configure({ ref: 'ssl_crl' })

export type SslCrl = typeof SslCrlSchema.infer

export const SslCrlEntrySchema = type({
  'issuer?': 'string',
  'last_update?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'next_update?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'revoked_certificates?': type(
    type({
      'revocation_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'serial_number?': 'string',
    }),
  ).array(),
  'signature_algorithm?': 'string',
  'status?': 'string',
  'storage_name?': 'string',
  'version?': 'string',
})
  .describe('A certificate revocation list entry.')
  .configure({ ref: 'ssl_crl_entry' })

export type SslCrlEntry = typeof SslCrlEntrySchema.infer

export const SslCrlEntriesSchema = type(SslCrlEntrySchema)
  .array()
  .configure({ ref: 'ssl_crl_entries' })

export type SslCrlEntries = typeof SslCrlEntriesSchema.infer

export const SslCrlsSchema = type(SslCrlSchema)
  .array()
  .describe('Array of ssl crl files')
  .configure({ ref: 'ssl_crls' })

export type SslCrls = typeof SslCrlsSchema.infer

export const SslCrtListSchema = type({ 'file?': 'string' })
  .describe('SSL Crt List file')
  .configure({ ref: 'ssl_crt_list' })

export type SslCrtList = typeof SslCrtListSchema.infer

export const SslCrtListEntrySchema = type({
  'file?': 'string',
  'line_number?': 'number.integer >= 0',
  'sni_filter?': 'string[]',
  'ssl_bind_config?': 'string',
})
  .describe('SSL Crt List Entry')
  .configure({ ref: 'ssl_crt_list_entry' })

export type SslCrtListEntry = typeof SslCrtListEntrySchema.infer

export const SslCrtListEntriesSchema = type(SslCrtListEntrySchema)
  .array()
  .describe('Array of SSL Crt List Entry')
  .configure({ ref: 'ssl_crt_list_entries' })

export type SslCrtListEntries = typeof SslCrtListEntriesSchema.infer

export const SslCrtListFileSchema = type({
  'description?': 'string',
  'file?': 'string',
  'size?': type('number.integer | null').describe('File size in bytes.'),
  'storage_name?': 'string',
})
  .describe('A file referencing one or more certificates with their configuration.')
  .configure({ ref: 'ssl_crt_list_file' })

export type SslCrtListFile = typeof SslCrtListFileSchema.infer

export const SslCrtListFilesSchema = type(SslCrtListFileSchema)
  .array()
  .describe('List of SSL certificate list files (crt-list)')
  .configure({ ref: 'ssl_crt_list_files' })

export type SslCrtListFiles = typeof SslCrtListFilesSchema.infer

export const SslCrtListsSchema = type(SslCrtListSchema)
  .array()
  .describe('Array of SSL Crt List')
  .configure({ ref: 'ssl_crt_lists' })

export type SslCrtLists = typeof SslCrtListsSchema.infer

export const SslOcspResponseSchema = type({
  'base64_response?': 'string',
  'ocsp_response_status?': 'string',
  'produced_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'responder_id?': 'string[]',
  'response_type?': 'string',
  'responses?': type({
    'cert_status?': 'string',
    'certificate_id?': 'unknown',
    'next_update?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    'revocation_reason?': 'string',
    'this_update?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  }),
  'version?': 'string',
})
  .describe('SSL OCSP Response')
  .configure({ ref: 'ssl_ocsp_response' })

export type SslOcspResponse = typeof SslOcspResponseSchema.infer

export const SslOcspUpdateSchema = type({
  'cert_id?': 'string',
  'failures?': 'number.integer',
  'last_update?': 'string',
  'last_update_status?': 'number.integer',
  'last_update_status_str?': 'string',
  'next_update?': 'string',
  'path?': 'string',
  'successes?': 'number.integer',
})
  .describe('SSL OCSP Update')
  .configure({ ref: 'ssl_ocsp_update' })

export type SslOcspUpdate = typeof SslOcspUpdateSchema.infer

export const SslProvidersSchema = type({ 'providers?': 'string[]' })
  .describe('SSL Providers')
  .configure({ ref: 'ssl_providers' })

export type SslProviders = typeof SslProvidersSchema.infer

export const StickTableSchema = type({
  'fields?': type(
    type({
      'field?': type.enumerated(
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
      ),
      'idx?': 'number.integer',
      'period?': 'number.integer',
      'type?': "'rate' | 'counter'",
    }),
  ).array(),
  'name?': 'string',
  'size?': 'number.integer | null',
  'type?': "'ip' | 'ipv6' | 'integer' | 'string' | 'binary'",
  'used?': 'number.integer | null',
})
  .describe('Stick Table Information')
  .configure({ ref: 'stick_table' })

export type StickTable = typeof StickTableSchema.infer

export const StickTableEntrySchema = type({
  'bytes_in_cnt?': 'number.integer | null',
  'bytes_in_rate?': 'number.integer | null',
  'bytes_out_cnt?': 'number.integer | null',
  'bytes_out_rate?': 'number.integer | null',
  'conn_cnt?': 'number.integer | null',
  'conn_cur?': 'number.integer | null',
  'conn_rate?': 'number.integer | null',
  'exp?': 'number.integer | null',
  'glitch_cnt?': 'number.integer | null',
  'glitch_rate?': 'number.integer | null',
  'gpc?': type({ 'idx?': 'number.integer', 'value?': 'number.integer | null' }),
  'gpc_rate?': type({ 'idx?': 'number.integer', 'value?': 'number.integer | null' }),
  'gpc0?': 'number.integer | null',
  'gpc0_rate?': 'number.integer | null',
  'gpc1?': 'number.integer | null',
  'gpc1_rate?': 'number.integer | null',
  'gpt?': type({ 'idx?': 'number.integer', 'value?': 'number.integer | null' }),
  'gpt0?': 'number.integer | null',
  'http_err_cnt?': 'number.integer | null',
  'http_err_rate?': 'number.integer | null',
  'http_fail_cnt?': 'number.integer | null',
  'http_fail_rate?': 'number.integer | null',
  'http_req_cnt?': 'number.integer | null',
  'http_req_rate?': 'number.integer | null',
  'id?': 'string',
  'key?': 'string',
  'server_id?': 'number.integer | null',
  'sess_cnt?': 'number.integer | null',
  'sess_rate?': 'number.integer | null',
  'use?': 'boolean',
})
  .describe('One entry in stick table')
  .configure({ ref: 'stick_table_entry' })

export type StickTableEntry = typeof StickTableEntrySchema.infer

export const StickTableEntriesSchema = type(StickTableEntrySchema)
  .array()
  .describe('Entries of one runtime stick table')
  .configure({ ref: 'stick_table_entries' })

export type StickTableEntries = typeof StickTableEntriesSchema.infer

export const StickTablesSchema = type(StickTableSchema)
  .array()
  .describe('Array of runtime stick tables')
  .configure({ ref: 'stick_tables' })

export type StickTables = typeof StickTablesSchema.infer

export const TablesSchema = type(TableSchema)
  .array()
  .describe('HAProxy table array')
  .configure({ ref: 'tables' })

export type Tables = typeof TablesSchema.infer

export const TraceEntrySchema = type({
  'metadata?': type({ '[string]': type({}) }),
  trace: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Trace parameters'),
})
  .describe('Configure a trace event')
  .configure({ ref: 'trace_entry' })

export type TraceEntry = typeof TraceEntrySchema.infer

export const TraceEntriesSchema = type(TraceEntrySchema)
  .array()
  .describe('list of entries in a traces section')
  .configure({ ref: 'trace_entries' })

export type TraceEntries = typeof TraceEntriesSchema.infer

export const TracesSchema = type({
  'entries?': TraceEntriesSchema,
  'metadata?': type({ '[string]': type({}) }),
  '+': 'reject',
})
  .describe('Trace events configuration')
  .configure({ ref: 'traces' })

export type Traces = typeof TracesSchema.infer

export const TransactionSchema = type({
  '_version?': 'number.integer',
  'id?': type('string').and(/^[^\s]+$/),
  'status?': "'failed' | 'outdated' | 'in_progress' | 'success'",
})
  .describe('HAProxy configuration transaction')
  .configure({ ref: 'transaction' })

export type Transaction = typeof TransactionSchema.infer

export const TransactionsSchema = type(TransactionSchema)
  .array()
  .describe('Configuration transactions array')
  .configure({ ref: 'transactions' })

export type Transactions = typeof TransactionsSchema.infer

export const UserSchema = type({
  'groups?': 'string',
  'metadata?': type({ '[string]': type({}) }),
  password: 'string',
  secure_password: 'boolean',
  username: type('string').and(/^[A-Za-z0-9-_.:${}"]+$/),
})
  .describe('HAProxy userlist user')
  .configure({ ref: 'user' })

export type User = typeof UserSchema.infer

export const UserlistBaseSchema = type({
  'metadata?': type({ '[string]': type({}) }),
  name: type('string').and(/^[A-Za-z0-9-_.:]+$/),
})
  .describe('HAProxy configuration of access control')
  .configure({ ref: 'userlist_base' })

export type UserlistBase = typeof UserlistBaseSchema.infer

export const UserlistSchema = type(UserlistBaseSchema)
  .and(
    type({
      'groups?': type({ '[string]': GroupSchema }),
      'users?': type({ '[string]': UserSchema }),
    }),
  )
  .describe('Userlist with all its children resources')
  .configure({ ref: 'userlist' })

export type Userlist = typeof UserlistSchema.infer

export const UserlistsSchema = type(UserlistSchema)
  .array()
  .describe('HAProxy userlists array')
  .configure({ ref: 'userlists' })

export type Userlists = typeof UserlistsSchema.infer

export const UsersSchema = type(UserSchema)
  .array()
  .describe('HAProxy userlist users array')
  .configure({ ref: 'users' })

export type Users = typeof UsersSchema.infer

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const AlreadyExistsResponse = {
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
  description: 'The specified resource already exists',
  headers: {
    'Configuration-Version': {
      description: 'Configuration file version',
      schema: resolver(type('string')),
    },
  },
}
export const BadRequestResponse = {
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
  description: 'Bad request',
  headers: {
    'Configuration-Version': {
      description: 'Configuration file version',
      schema: resolver(type('string')),
    },
  },
}
export const DefaultErrorResponse = {
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
  description: 'General Error',
  headers: {
    'Configuration-Version': {
      description: 'Configuration file version',
      schema: resolver(type('string')),
    },
  },
}
export const NotAcceptableResponse = {
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
  description: 'The specified resource cannot be handled',
  headers: {
    'Configuration-Version': {
      description: 'Configuration file version',
      schema: resolver(type('string')),
    },
  },
}
export const NotFoundResponse = {
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
  description: 'The specified resource was not found',
  headers: {
    'Configuration-Version': {
      description: 'Configuration file version',
      schema: resolver(type('string')),
    },
  },
}
export const TooManyRequestsResponse = {
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
  description: 'Too many open transactions',
  headers: {
    'Configuration-Version': {
      description: 'Configuration file version',
      schema: resolver(type('string')),
    },
  },
}
