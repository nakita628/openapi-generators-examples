import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AclFileEntrySchema,
  AclFileSchema,
  AclFilesEntriesSchema,
  AclFilesSchema,
  AclSchema,
  AclsSchema,
  AcmeProviderSchema,
  AcmeProvidersSchema,
  AcmeStatusSchema,
  BackendSchema,
  BackendSwitchingRuleSchema,
  BackendSwitchingRulesSchema,
  BackendsSchema,
  BalanceSchema,
  BindSchema,
  BindsSchema,
  CacheSchema,
  CachesSchema,
  CaptureSchema,
  CapturesSchema,
  CrtLoadSchema,
  CrtLoadsSchema,
  CrtStoreSchema,
  CrtStoresSchema,
  DefaultsSchema,
  DefaultsSectionsSchema,
  DgramBindSchema,
  DgramBindsSchema,
  EndpointsSchema,
  ErrorfileSchema,
  FcgiAppSchema,
  FcgiAppsSchema,
  FilterConfigSchema,
  FilterConfigsSchema,
  FilterRuleSchema,
  FilterRulesSchema,
  FilterSchema,
  FilterSelectorSchema,
  FilterSequenceRuleSchema,
  FilterSequenceSchema,
  FilterSequencesSchema,
  FiltersSchema,
  ForceBeSwitchSchema,
  ForceBeSwitchesSchema,
  ForwardforSchema,
  FrontendSchema,
  FrontendsSchema,
  GeneralFileSchema,
  GeneralFilesSchema,
  GlobalSchema,
  GroupSchema,
  GroupsSchema,
  HealthCheckSchema,
  HealthChecksSchema,
  HttpAfterResponseRuleSchema,
  HttpAfterResponseRulesSchema,
  HttpCheckSchema,
  HttpChecksSchema,
  HttpErrorRuleSchema,
  HttpErrorRulesSchema,
  HttpErrorsSectionSchema,
  HttpErrorsSectionsSchema,
  HttpHardeningSchema,
  HttpHardeningsSchema,
  HttpRequestRuleSchema,
  HttpRequestRulesSchema,
  HttpResponseRuleSchema,
  HttpResponseRulesSchema,
  LogForwardSchema,
  LogForwardsSchema,
  LogProfileSchema,
  LogProfileStepsSchema,
  LogProfilesSchema,
  LogTargetSchema,
  LogTargetsSchema,
  LoggersSectionSchema,
  LoggersSectionsSchema,
  MailerEntriesSchema,
  MailerEntrySchema,
  MailersSectionSchema,
  MailersSectionsSchema,
  MapEntriesSchema,
  MapEntrySchema,
  MapSchema,
  MapsSchema,
  NameserverSchema,
  NameserversSchema,
  NativeStatsSchema,
  PeerEntriesSchema,
  PeerEntrySchema,
  PeerSectionSchema,
  PeerSectionsSchema,
  ProcessInfoSchema,
  QuicInitialRuleSchema,
  QuicInitialRulesSchema,
  ReloadSchema,
  ReloadsSchema,
  ResolverSchema,
  ResolversSchema,
  ReturnHeaderSchema,
  RingSchema,
  RingsSchema,
  RuntimeAddServerSchema,
  RuntimeServerSchema,
  RuntimeServersSchema,
  ServerSchema,
  ServerSwitchingRuleSchema,
  ServerSwitchingRulesSchema,
  ServerTemplateSchema,
  ServerTemplatesSchema,
  ServersSchema,
  SiteSchema,
  SitesSchema,
  SpoeAgentSchema,
  SpoeAgentsSchema,
  SpoeFilesSchema,
  SpoeGroupSchema,
  SpoeGroupsSchema,
  SpoeMessageSchema,
  SpoeMessagesSchema,
  SpoeScopeSchema,
  SpoeScopesSchema,
  SpoeTransactionSchema,
  SpoeTransactionsSchema,
  SslCaFileSchema,
  SslCaFilesSchema,
  SslCertificateSchema,
  SslCertificatesSchema,
  SslCrlEntriesSchema,
  SslCrlsSchema,
  SslCrtListEntriesSchema,
  SslCrtListEntrySchema,
  SslCrtListFileSchema,
  SslCrtListFilesSchema,
  SslCrtListsSchema,
  SslFrontUseSchema,
  SslFrontUsesSchema,
  StickRuleSchema,
  StickRulesSchema,
  StickTableEntriesSchema,
  StickTableEntrySchema,
  StickTableSchema,
  StickTablesSchema,
  TableSchema,
  TablesSchema,
  TcpCheckSchema,
  TcpChecksSchema,
  TcpRequestRuleSchema,
  TcpRequestRulesSchema,
  TcpResponseRuleSchema,
  TcpResponseRulesSchema,
  TraceEntriesSchema,
  TraceEntrySchema,
  TracesSchema,
  TransactionSchema,
  TransactionsSchema,
  UserSchema,
  UserlistSchema,
  UserlistsSchema,
  UsersSchema,
} from '../components'

const t = initTRPC.create()

export const servicesRouter = t.router({
  getServices: t.procedure.output(EndpointsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxy: t.procedure.output(EndpointsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyConfiguration: t.procedure.output(EndpointsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyConfigurationAcme: t.procedure
    .input(type({ 'transaction_id?': 'string' }))
    .output(AcmeProvidersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationAcme: t.procedure
    .input(
      type({
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'account_key?': type('string').describe('Path where the the ACME account key is stored'),
        'acme_provider?': type('string').describe('DNS provider for the dns-01 challenge'),
        'acme_vars?': type({ '[string]': 'string' }).describe(
          'List of variables passed to the dns-01 provider (typically API keys)',
        ),
        'bits?': type('number.integer | null').describe(
          'Number of bits used when generating an RSA certificate. Ignored when keytype is ECDSA (curves is used instead).',
        ),
        'challenge?': type("'http-01' | 'dns-01' | 'dns-persist-01'").describe(
          'ACME challenge type.',
        ),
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
      }),
    )
    .output(AcmeProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationAcmeName: t.procedure
    .input(type({ name: 'string', 'transaction_id?': 'string' }))
    .output(AcmeProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationAcmeName: t.procedure
    .input(
      type({
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'account_key?': type('string').describe('Path where the the ACME account key is stored'),
        'acme_provider?': type('string').describe('DNS provider for the dns-01 challenge'),
        'acme_vars?': type({ '[string]': 'string' }).describe(
          'List of variables passed to the dns-01 provider (typically API keys)',
        ),
        'bits?': type('number.integer | null').describe(
          'Number of bits used when generating an RSA certificate. Ignored when keytype is ECDSA (curves is used instead).',
        ),
        'challenge?': type("'http-01' | 'dns-01' | 'dns-persist-01'").describe(
          'ACME challenge type.',
        ),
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
        'profile?': type('string').describe(
          "Request a specific certificate profile from the CA by including a 'profile'\nfield in the newOrder request (draft-ietf-acme-profiles). Profile names\nare CA-specific short identifiers (e.g. 'classic', 'shortlived').\n",
        ),
        'reuse_key?': type("'enabled' | 'disabled'").describe(
          'Try to reuse the private key instead of generating a new one.',
        ),
      }),
    )
    .output(AcmeProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationAcmeName: t.procedure
    .input(
      type({
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackends: t.procedure
    .input(type({ 'transaction_id?': 'string', 'full_section?': 'boolean' }))
    .output(BackendsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackends: t.procedure
    .input(
      type({
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'full_section?': 'boolean',
        body: BackendSchema,
      }),
    )
    .output(BackendSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsName: t.procedure
    .input(type({ name: 'string', 'transaction_id?': 'string', 'full_section?': 'boolean' }))
    .output(BackendSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsName: t.procedure
    .input(
      type({
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'full_section?': 'boolean',
        body: BackendSchema,
      }),
    )
    .output(BackendSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsName: t.procedure
    .input(
      type({
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameAcls: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'acl_name?': 'string',
        'transaction_id?': 'string',
      }),
    )
    .output(AclsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameAcls: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: AclsSchema,
      }),
    )
    .output(AclsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameAclsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(AclSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameAclsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        acl_name: type('string').and(/^[^\s]+$/),
        criterion: type('string').and(/^[^\s]+$/),
        'metadata?': type({ '[string]': type({}) }),
        'value?': 'string',
      }),
    )
    .output(AclSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameAclsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        acl_name: type('string').and(/^[^\s]+$/),
        criterion: type('string').and(/^[^\s]+$/),
        'metadata?': type({ '[string]': type({}) }),
        'value?': 'string',
      }),
    )
    .output(AclSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameAclsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameFilterConfigs: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(FilterConfigsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameFilterConfigs: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: FilterConfigsSchema,
      }),
    )
    .output(FilterConfigsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameFilterConfigsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(FilterConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameFilterConfigsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(FilterConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameFilterConfigsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(FilterConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameFilterConfigsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameFilterRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(FilterRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameFilterRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: FilterRulesSchema,
      }),
    )
    .output(FilterRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameFilterRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(FilterRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameFilterRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        filters: type(type(FilterSelectorSchema).array()).and(type('unknown[] >= 1')),
        'metadata?': type({ '[string]': type({}) }),
        type: "'enable' | 'disable'",
      }),
    )
    .output(FilterRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameFilterRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        filters: type(type(FilterSelectorSchema).array()).and(type('unknown[] >= 1')),
        'metadata?': type({ '[string]': type({}) }),
        type: "'enable' | 'disable'",
      }),
    )
    .output(FilterRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameFilterRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameFilterSequences: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(FilterSequencesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameFilterSequences: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: FilterSequencesSchema,
      }),
    )
    .output(FilterSequencesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameFilterSequencesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(FilterSequenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameFilterSequencesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'metadata?': type({ '[string]': type({}) }),
        rules: type(type(FilterSequenceRuleSchema).array()).and(type('unknown[] >= 1')),
        side: "'global' | 'request' | 'response'",
      }),
    )
    .output(FilterSequenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameFilterSequencesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'metadata?': type({ '[string]': type({}) }),
        rules: type(type(FilterSequenceRuleSchema).array()).and(type('unknown[] >= 1')),
        side: "'global' | 'request' | 'response'",
      }),
    )
    .output(FilterSequenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameFilterSequencesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameFilters: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(FiltersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameFilters: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: FiltersSchema,
      }),
    )
    .output(FiltersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameFiltersIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(FilterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameFiltersIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(FilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameFiltersIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(FilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameFiltersIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(HttpAfterResponseRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: HttpAfterResponseRulesSchema,
      }),
    )
    .output(HttpAfterResponseRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(HttpAfterResponseRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(HttpAfterResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(HttpAfterResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameHttpChecks: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(HttpChecksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameHttpChecks: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: HttpChecksSchema,
      }),
    )
    .output(HttpChecksSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameHttpChecksIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(HttpCheckSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameHttpChecksIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
        'via_socks4?': 'boolean',
      }),
    )
    .output(HttpCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameHttpChecksIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
        'via_socks4?': 'boolean',
      }),
    )
    .output(HttpCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameHttpChecksIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameHttpErrorRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(HttpErrorRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameHttpErrorRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: HttpErrorRulesSchema,
      }),
    )
    .output(HttpErrorRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(HttpErrorRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(HttpErrorRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(HttpErrorRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameHttpRequestRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(HttpRequestRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameHttpRequestRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: HttpRequestRulesSchema,
      }),
    )
    .output(HttpRequestRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(HttpRequestRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(HttpRequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(HttpRequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameHttpResponseRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(HttpResponseRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameHttpResponseRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: HttpResponseRulesSchema,
      }),
    )
    .output(HttpResponseRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(HttpResponseRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(HttpResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(HttpResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameLogTargets: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(LogTargetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameLogTargets: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: LogTargetsSchema,
      }),
    )
    .output(LogTargetsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameLogTargetsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(LogTargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameLogTargetsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
        'format?':
          "'local' | 'rfc3164' | 'rfc5424' | 'priority' | 'short' | 'timed' | 'iso' | 'raw'",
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
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameLogTargetsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
        'format?':
          "'local' | 'rfc3164' | 'rfc5424' | 'priority' | 'short' | 'timed' | 'iso' | 'raw'",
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
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameLogTargetsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameServerSwitchingRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(ServerSwitchingRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameServerSwitchingRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: ServerSwitchingRulesSchema,
      }),
    )
    .output(ServerSwitchingRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameServerSwitchingRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(ServerSwitchingRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameServerSwitchingRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'cond?': "'if' | 'unless'",
        'cond_test?': 'string',
        'metadata?': type({ '[string]': type({}) }),
        target_server: type('string').and(/^[^\s]+$/),
      }),
    )
    .output(ServerSwitchingRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameServerSwitchingRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'cond?': "'if' | 'unless'",
        'cond_test?': 'string',
        'metadata?': type({ '[string]': type({}) }),
        target_server: type('string').and(/^[^\s]+$/),
      }),
    )
    .output(ServerSwitchingRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameServerSwitchingRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameServerTemplates: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(ServerTemplatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameServerTemplates: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: ServerTemplateSchema,
      }),
    )
    .output(ServerTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameServerTemplatesPrefix: t.procedure
    .input(
      type({
        prefix: 'string',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(ServerTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameServerTemplatesPrefix: t.procedure
    .input(
      type({
        prefix: 'string',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: ServerTemplateSchema,
      }),
    )
    .output(ServerTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameServerTemplatesPrefix: t.procedure
    .input(
      type({
        prefix: 'string',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameServers: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(ServersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameServers: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: ServerSchema,
      }),
    )
    .output(ServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameServersName: t.procedure
    .input(
      type({
        name: 'string',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(ServerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameServersName: t.procedure
    .input(
      type({
        name: 'string',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: ServerSchema,
      }),
    )
    .output(ServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameServersName: t.procedure
    .input(
      type({
        name: 'string',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameStickRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(StickRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameStickRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: StickRulesSchema,
      }),
    )
    .output(StickRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameStickRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(StickRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameStickRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'cond?': "'if' | 'unless'",
        'cond_test?': 'string',
        'metadata?': type({ '[string]': type({}) }),
        pattern: type('string').and(/^[^\s]+$/),
        'table?': type('string').and(/^[^\s]+$/),
        type: "'match' | 'on' | 'store-request' | 'store-response'",
      }),
    )
    .output(StickRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameStickRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'cond?': "'if' | 'unless'",
        'cond_test?': 'string',
        'metadata?': type({ '[string]': type({}) }),
        pattern: type('string').and(/^[^\s]+$/),
        'table?': type('string').and(/^[^\s]+$/),
        type: "'match' | 'on' | 'store-request' | 'store-response'",
      }),
    )
    .output(StickRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameStickRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameTcpChecks: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(TcpChecksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameTcpChecks: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: TcpChecksSchema,
      }),
    )
    .output(TcpChecksSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameTcpChecksIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(TcpCheckSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameTcpChecksIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(TcpCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameTcpChecksIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(TcpCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameTcpChecksIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameTcpRequestRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(TcpRequestRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameTcpRequestRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: TcpRequestRulesSchema,
      }),
    )
    .output(TcpRequestRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(TcpRequestRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(TcpRequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(TcpRequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameTcpResponseRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(TcpResponseRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameTcpResponseRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: TcpResponseRulesSchema,
      }),
    )
    .output(TcpResponseRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationBackendsParentNameTcpResponseRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(TcpResponseRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationBackendsParentNameTcpResponseRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(TcpResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationBackendsParentNameTcpResponseRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(TcpResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationBackendsParentNameTcpResponseRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationCaches: t.procedure
    .input(type({ 'transaction_id?': 'string' }))
    .output(CachesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationCaches: t.procedure
    .input(
      type({
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(CacheSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationCachesName: t.procedure
    .input(type({ name: 'string', 'transaction_id?': 'string' }))
    .output(CacheSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationCachesName: t.procedure
    .input(
      type({
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
        'process_vary?': 'boolean | null',
        'total_max_size?': 'number.integer >= 1 & number.integer <= 4095',
      }),
    )
    .output(CacheSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationCachesName: t.procedure
    .input(
      type({
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationCrtStores: t.procedure
    .input(type({ 'transaction_id?': 'string', 'full_section?': 'boolean' }))
    .output(CrtStoresSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationCrtStores: t.procedure
    .input(
      type({
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'full_section?': 'boolean',
        body: CrtStoreSchema,
      }),
    )
    .output(CrtStoreSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationCrtStoresCrtStoreCrtLoads: t.procedure
    .input(type({ crt_store: 'string', 'transaction_id?': 'string' }))
    .output(CrtLoadsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationCrtStoresCrtStoreCrtLoads: t.procedure
    .input(
      type({
        crt_store: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(CrtLoadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationCrtStoresCrtStoreCrtLoadsCertificate: t.procedure
    .input(type({ crt_store: 'string', certificate: 'string', 'transaction_id?': 'string' }))
    .output(CrtLoadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationCrtStoresCrtStoreCrtLoadsCertificate: t.procedure
    .input(
      type({
        crt_store: 'string',
        certificate: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'acme?': type('string').describe('ACME section name to use'),
        'alias?': type('string').describe('Certificate alias'),
        'bits?': type('number.integer | null').describe(
          'Number of bits used with generate-dummy and the RSA key type (default 2048)',
        ),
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
      }),
    )
    .output(CrtLoadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationCrtStoresCrtStoreCrtLoadsCertificate: t.procedure
    .input(
      type({
        crt_store: 'string',
        certificate: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationCrtStoresName: t.procedure
    .input(type({ name: 'string', 'transaction_id?': 'string', 'full_section?': 'boolean' }))
    .output(CrtStoreSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationCrtStoresName: t.procedure
    .input(
      type({
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'full_section?': 'boolean',
        body: CrtStoreSchema,
      }),
    )
    .output(CrtStoreSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationCrtStoresName: t.procedure
    .input(
      type({
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'full_section?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaults: t.procedure
    .input(type({ 'transaction_id?': 'string', 'full_section?': 'boolean' }))
    .output(DefaultsSectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaults: t.procedure
    .input(
      type({
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'full_section?': 'boolean',
        body: DefaultsSchema,
      }),
    )
    .output(DefaultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaults: t.procedure
    .input(
      type({
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'full_section?': 'boolean',
        body: DefaultsSchema,
      }),
    )
    .output(DefaultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsName: t.procedure
    .input(type({ name: 'string', 'transaction_id?': 'string', 'full_section?': 'boolean' }))
    .output(DefaultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsName: t.procedure
    .input(
      type({
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'full_section?': 'boolean',
        body: DefaultsSchema,
      }),
    )
    .output(DefaultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsName: t.procedure
    .input(
      type({
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'full_section?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameAcls: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'acl_name?': 'string',
        'transaction_id?': 'string',
      }),
    )
    .output(AclsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameAcls: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: AclsSchema,
      }),
    )
    .output(AclsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameAclsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(AclSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameAclsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        acl_name: type('string').and(/^[^\s]+$/),
        criterion: type('string').and(/^[^\s]+$/),
        'metadata?': type({ '[string]': type({}) }),
        'value?': 'string',
      }),
    )
    .output(AclSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameAclsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        acl_name: type('string').and(/^[^\s]+$/),
        criterion: type('string').and(/^[^\s]+$/),
        'metadata?': type({ '[string]': type({}) }),
        'value?': 'string',
      }),
    )
    .output(AclSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameAclsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameFilterConfigs: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(FilterConfigsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameFilterConfigs: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: FilterConfigsSchema,
      }),
    )
    .output(FilterConfigsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameFilterConfigsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(FilterConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameFilterConfigsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(FilterConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameFilterConfigsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(FilterConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameFilterConfigsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameFilterRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(FilterRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameFilterRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: FilterRulesSchema,
      }),
    )
    .output(FilterRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameFilterRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(FilterRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameFilterRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        filters: type(type(FilterSelectorSchema).array()).and(type('unknown[] >= 1')),
        'metadata?': type({ '[string]': type({}) }),
        type: "'enable' | 'disable'",
      }),
    )
    .output(FilterRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameFilterRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        filters: type(type(FilterSelectorSchema).array()).and(type('unknown[] >= 1')),
        'metadata?': type({ '[string]': type({}) }),
        type: "'enable' | 'disable'",
      }),
    )
    .output(FilterRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameFilterRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameFilterSequences: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(FilterSequencesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameFilterSequences: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: FilterSequencesSchema,
      }),
    )
    .output(FilterSequencesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameFilterSequencesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(FilterSequenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameFilterSequencesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'metadata?': type({ '[string]': type({}) }),
        rules: type(type(FilterSequenceRuleSchema).array()).and(type('unknown[] >= 1')),
        side: "'global' | 'request' | 'response'",
      }),
    )
    .output(FilterSequenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameFilterSequencesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'metadata?': type({ '[string]': type({}) }),
        rules: type(type(FilterSequenceRuleSchema).array()).and(type('unknown[] >= 1')),
        side: "'global' | 'request' | 'response'",
      }),
    )
    .output(FilterSequenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameFilterSequencesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(HttpAfterResponseRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: HttpAfterResponseRulesSchema,
      }),
    )
    .output(HttpAfterResponseRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(HttpAfterResponseRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(HttpAfterResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(HttpAfterResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameHttpChecks: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(HttpChecksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameHttpChecks: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: HttpChecksSchema,
      }),
    )
    .output(HttpChecksSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameHttpChecksIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(HttpCheckSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameHttpChecksIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
        'via_socks4?': 'boolean',
      }),
    )
    .output(HttpCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameHttpChecksIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
        'via_socks4?': 'boolean',
      }),
    )
    .output(HttpCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameHttpChecksIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameHttpErrorRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(HttpErrorRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameHttpErrorRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: HttpErrorRulesSchema,
      }),
    )
    .output(HttpErrorRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(HttpErrorRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(HttpErrorRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(HttpErrorRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameHttpRequestRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(HttpRequestRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameHttpRequestRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: HttpRequestRulesSchema,
      }),
    )
    .output(HttpRequestRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(HttpRequestRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(HttpRequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(HttpRequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameHttpResponseRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(HttpResponseRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameHttpResponseRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: HttpResponseRulesSchema,
      }),
    )
    .output(HttpResponseRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(HttpResponseRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(HttpResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(HttpResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameLogTargets: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(LogTargetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameLogTargets: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: LogTargetsSchema,
      }),
    )
    .output(LogTargetsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameLogTargetsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(LogTargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameLogTargetsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
        'format?':
          "'local' | 'rfc3164' | 'rfc5424' | 'priority' | 'short' | 'timed' | 'iso' | 'raw'",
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
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameLogTargetsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
        'format?':
          "'local' | 'rfc3164' | 'rfc5424' | 'priority' | 'short' | 'timed' | 'iso' | 'raw'",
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
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameLogTargetsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameQuicInitialRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(QuicInitialRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameQuicInitialRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: QuicInitialRulesSchema,
      }),
    )
    .output(QuicInitialRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameQuicInitialRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(QuicInitialRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameQuicInitialRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'cond?': "'if' | 'unless'",
        'cond_test?': 'string',
        'log_profile?': 'string',
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
        'metadata?': type({ '[string]': type({}) }),
        type: "'reject' | 'accept' | 'send-retry' | 'dgram-drop' | 'do-log'",
      }),
    )
    .output(QuicInitialRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameQuicInitialRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'cond?': "'if' | 'unless'",
        'cond_test?': 'string',
        'log_profile?': 'string',
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
        'metadata?': type({ '[string]': type({}) }),
        type: "'reject' | 'accept' | 'send-retry' | 'dgram-drop' | 'do-log'",
      }),
    )
    .output(QuicInitialRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameQuicInitialRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameTcpChecks: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(TcpChecksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameTcpChecks: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: TcpChecksSchema,
      }),
    )
    .output(TcpChecksSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameTcpChecksIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(TcpCheckSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameTcpChecksIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(TcpCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameTcpChecksIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(TcpCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameTcpChecksIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameTcpRequestRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(TcpRequestRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameTcpRequestRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: TcpRequestRulesSchema,
      }),
    )
    .output(TcpRequestRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(TcpRequestRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(TcpRequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(TcpRequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameTcpResponseRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(TcpResponseRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameTcpResponseRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: TcpResponseRulesSchema,
      }),
    )
    .output(TcpResponseRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationDefaultsParentNameTcpResponseRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(TcpResponseRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationDefaultsParentNameTcpResponseRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(TcpResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationDefaultsParentNameTcpResponseRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(TcpResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationDefaultsParentNameTcpResponseRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFcgiApps: t.procedure
    .input(type({ 'transaction_id?': 'string', 'full_section?': 'boolean' }))
    .output(FcgiAppsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFcgiApps: t.procedure
    .input(
      type({
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'full_section?': 'boolean',
        body: FcgiAppSchema,
      }),
    )
    .output(FcgiAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFcgiAppsName: t.procedure
    .input(type({ name: 'string', 'transaction_id?': 'string', 'full_section?': 'boolean' }))
    .output(FcgiAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFcgiAppsName: t.procedure
    .input(
      type({
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'full_section?': 'boolean',
        body: FcgiAppSchema,
      }),
    )
    .output(FcgiAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFcgiAppsName: t.procedure
    .input(
      type({
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFcgiAppsParentNameAcls: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'acl_name?': 'string',
        'transaction_id?': 'string',
      }),
    )
    .output(AclsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFcgiAppsParentNameAcls: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: AclsSchema,
      }),
    )
    .output(AclsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFcgiAppsParentNameAclsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(AclSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFcgiAppsParentNameAclsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        acl_name: type('string').and(/^[^\s]+$/),
        criterion: type('string').and(/^[^\s]+$/),
        'metadata?': type({ '[string]': type({}) }),
        'value?': 'string',
      }),
    )
    .output(AclSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFcgiAppsParentNameAclsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        acl_name: type('string').and(/^[^\s]+$/),
        criterion: type('string').and(/^[^\s]+$/),
        'metadata?': type({ '[string]': type({}) }),
        'value?': 'string',
      }),
    )
    .output(AclSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFcgiAppsParentNameAclsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontends: t.procedure
    .input(type({ 'transaction_id?': 'string', 'full_section?': 'boolean' }))
    .output(FrontendsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontends: t.procedure
    .input(
      type({
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'full_section?': 'boolean',
        body: FrontendSchema,
      }),
    )
    .output(FrontendSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsName: t.procedure
    .input(type({ name: 'string', 'transaction_id?': 'string', 'full_section?': 'boolean' }))
    .output(FrontendSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsName: t.procedure
    .input(
      type({
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'full_section?': 'boolean',
        body: FrontendSchema,
      }),
    )
    .output(FrontendSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsName: t.procedure
    .input(
      type({
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameAcls: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'acl_name?': 'string',
        'transaction_id?': 'string',
      }),
    )
    .output(AclsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameAcls: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: AclsSchema,
      }),
    )
    .output(AclsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameAclsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(AclSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameAclsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        acl_name: type('string').and(/^[^\s]+$/),
        criterion: type('string').and(/^[^\s]+$/),
        'metadata?': type({ '[string]': type({}) }),
        'value?': 'string',
      }),
    )
    .output(AclSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameAclsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        acl_name: type('string').and(/^[^\s]+$/),
        criterion: type('string').and(/^[^\s]+$/),
        'metadata?': type({ '[string]': type({}) }),
        'value?': 'string',
      }),
    )
    .output(AclSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameAclsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(BackendSwitchingRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: BackendSwitchingRulesSchema,
      }),
    )
    .output(BackendSwitchingRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(BackendSwitchingRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'cond?': "'if' | 'unless'",
        'cond_test?': 'string',
        'metadata?': type({ '[string]': type({}) }),
        name: type('string').and(/^[^\s]+$/),
      }),
    )
    .output(BackendSwitchingRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'cond?': "'if' | 'unless'",
        'cond_test?': 'string',
        'metadata?': type({ '[string]': type({}) }),
        name: type('string').and(/^[^\s]+$/),
      }),
    )
    .output(BackendSwitchingRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameBackendSwitchingRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameBinds: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(BindsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameBinds: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: BindSchema,
      }),
    )
    .output(BindSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameBindsName: t.procedure
    .input(
      type({
        name: 'string',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(BindSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameBindsName: t.procedure
    .input(
      type({
        name: 'string',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: BindSchema,
      }),
    )
    .output(BindSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameBindsName: t.procedure
    .input(
      type({
        name: 'string',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameCaptures: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(CapturesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameCaptures: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: CapturesSchema,
      }),
    )
    .output(CapturesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameCapturesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(CaptureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameCapturesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        length: 'number.integer',
        'metadata?': type({ '[string]': type({}) }),
        type: "'request' | 'response'",
      }),
    )
    .output(CaptureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameCapturesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        length: 'number.integer',
        'metadata?': type({ '[string]': type({}) }),
        type: "'request' | 'response'",
      }),
    )
    .output(CaptureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameCapturesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameFilterConfigs: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(FilterConfigsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameFilterConfigs: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: FilterConfigsSchema,
      }),
    )
    .output(FilterConfigsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameFilterConfigsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(FilterConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameFilterConfigsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(FilterConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameFilterConfigsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(FilterConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameFilterConfigsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameFilterRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(FilterRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameFilterRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: FilterRulesSchema,
      }),
    )
    .output(FilterRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameFilterRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(FilterRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameFilterRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        filters: type(type(FilterSelectorSchema).array()).and(type('unknown[] >= 1')),
        'metadata?': type({ '[string]': type({}) }),
        type: "'enable' | 'disable'",
      }),
    )
    .output(FilterRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameFilterRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        filters: type(type(FilterSelectorSchema).array()).and(type('unknown[] >= 1')),
        'metadata?': type({ '[string]': type({}) }),
        type: "'enable' | 'disable'",
      }),
    )
    .output(FilterRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameFilterRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameFilterSequences: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(FilterSequencesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameFilterSequences: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: FilterSequencesSchema,
      }),
    )
    .output(FilterSequencesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameFilterSequencesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(FilterSequenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameFilterSequencesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'metadata?': type({ '[string]': type({}) }),
        rules: type(type(FilterSequenceRuleSchema).array()).and(type('unknown[] >= 1')),
        side: "'global' | 'request' | 'response'",
      }),
    )
    .output(FilterSequenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameFilterSequencesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'metadata?': type({ '[string]': type({}) }),
        rules: type(type(FilterSequenceRuleSchema).array()).and(type('unknown[] >= 1')),
        side: "'global' | 'request' | 'response'",
      }),
    )
    .output(FilterSequenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameFilterSequencesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameFilters: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(FiltersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameFilters: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: FiltersSchema,
      }),
    )
    .output(FiltersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameFiltersIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(FilterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameFiltersIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(FilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameFiltersIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(FilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameFiltersIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameForceBeSwitches: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(ForceBeSwitchesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameForceBeSwitches: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        cond: "'if' | 'unless'",
        cond_test: 'string',
        'metadata?': type({ '[string]': type({}) }),
      }),
    )
    .output(ForceBeSwitchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameForceBeSwitchesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(ForceBeSwitchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameForceBeSwitchesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        cond: "'if' | 'unless'",
        cond_test: 'string',
        'metadata?': type({ '[string]': type({}) }),
      }),
    )
    .output(ForceBeSwitchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameForceBeSwitchesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(HttpAfterResponseRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: HttpAfterResponseRulesSchema,
      }),
    )
    .output(HttpAfterResponseRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(HttpAfterResponseRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(HttpAfterResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(HttpAfterResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameHttpAfterResponseRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameHttpErrorRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(HttpErrorRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameHttpErrorRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: HttpErrorRulesSchema,
      }),
    )
    .output(HttpErrorRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(HttpErrorRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(HttpErrorRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(HttpErrorRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameHttpErrorRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameHttpRequestRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(HttpRequestRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameHttpRequestRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: HttpRequestRulesSchema,
      }),
    )
    .output(HttpRequestRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(HttpRequestRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(HttpRequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(HttpRequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameHttpRequestRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameHttpResponseRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(HttpResponseRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameHttpResponseRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: HttpResponseRulesSchema,
      }),
    )
    .output(HttpResponseRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(HttpResponseRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(HttpResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(HttpResponseRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameHttpResponseRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameLogTargets: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(LogTargetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameLogTargets: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: LogTargetsSchema,
      }),
    )
    .output(LogTargetsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameLogTargetsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(LogTargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameLogTargetsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
        'format?':
          "'local' | 'rfc3164' | 'rfc5424' | 'priority' | 'short' | 'timed' | 'iso' | 'raw'",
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
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameLogTargetsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
        'format?':
          "'local' | 'rfc3164' | 'rfc5424' | 'priority' | 'short' | 'timed' | 'iso' | 'raw'",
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
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameLogTargetsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameQuicInitialRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(QuicInitialRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameQuicInitialRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: QuicInitialRulesSchema,
      }),
    )
    .output(QuicInitialRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameQuicInitialRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(QuicInitialRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameQuicInitialRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'cond?': "'if' | 'unless'",
        'cond_test?': 'string',
        'log_profile?': 'string',
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
        'metadata?': type({ '[string]': type({}) }),
        type: "'reject' | 'accept' | 'send-retry' | 'dgram-drop' | 'do-log'",
      }),
    )
    .output(QuicInitialRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameQuicInitialRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'cond?': "'if' | 'unless'",
        'cond_test?': 'string',
        'log_profile?': 'string',
        'loggers?': type(type('string').and(/^[A-Za-z0-9-_.:]+$/))
          .array()
          .describe('Names of the loggers sections to log to instead of the loggers of the proxy.'),
        'metadata?': type({ '[string]': type({}) }),
        type: "'reject' | 'accept' | 'send-retry' | 'dgram-drop' | 'do-log'",
      }),
    )
    .output(QuicInitialRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameQuicInitialRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameSslFrontUses: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(SslFrontUsesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameSslFrontUses: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(SslFrontUseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameSslFrontUsesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(SslFrontUseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameSslFrontUsesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(SslFrontUseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameSslFrontUsesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameTcpRequestRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(TcpRequestRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameTcpRequestRules: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: TcpRequestRulesSchema,
      }),
    )
    .output(TcpRequestRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationFrontendsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(TcpRequestRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationFrontendsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(TcpRequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationFrontendsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(TcpRequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationFrontendsParentNameTcpRequestRulesIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationGlobal: t.procedure
    .input(type({ 'transaction_id?': 'string', 'full_section?': 'boolean' }))
    .output(GlobalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationGlobal: t.procedure
    .input(
      type({
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'full_section?': 'boolean',
        body: GlobalSchema,
      }),
    )
    .output(GlobalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationGlobalLogTargets: t.procedure
    .input(type({ 'transaction_id?': 'string' }))
    .output(LogTargetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationGlobalLogTargets: t.procedure
    .input(
      type({
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: LogTargetsSchema,
      }),
    )
    .output(LogTargetsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationGlobalLogTargetsIndex: t.procedure
    .input(type({ index: 'number.integer', 'transaction_id?': 'string' }))
    .output(LogTargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationGlobalLogTargetsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
        'format?':
          "'local' | 'rfc3164' | 'rfc5424' | 'priority' | 'short' | 'timed' | 'iso' | 'raw'",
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
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationGlobalLogTargetsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
        'format?':
          "'local' | 'rfc3164' | 'rfc5424' | 'priority' | 'short' | 'timed' | 'iso' | 'raw'",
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
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationGlobalLogTargetsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationGroups: t.procedure
    .input(type({ userlist: 'string', 'transaction_id?': 'string' }))
    .output(GroupsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationGroups: t.procedure
    .input(
      type({
        userlist: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'metadata?': type({ '[string]': type({}) }),
        name: type('string').and(/^[A-Za-z0-9-_.:${}"]+$/),
        'users?': 'string',
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationGroupsName: t.procedure
    .input(type({ name: 'string', userlist: 'string', 'transaction_id?': 'string' }))
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationGroupsName: t.procedure
    .input(
      type({
        name: 'string',
        userlist: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'metadata?': type({ '[string]': type({}) }),
        'users?': 'string',
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationGroupsName: t.procedure
    .input(
      type({
        name: 'string',
        userlist: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationHealthchecks: t.procedure
    .input(type({ 'transaction_id?': 'string', 'full_section?': 'boolean' }))
    .output(HealthChecksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationHealthchecks: t.procedure
    .input(
      type({
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'full_section?': 'boolean',
        body: HealthCheckSchema,
      }),
    )
    .output(HealthCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationHealthchecksName: t.procedure
    .input(type({ name: 'string', 'transaction_id?': 'string', 'full_section?': 'boolean' }))
    .output(HealthCheckSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationHealthchecksName: t.procedure
    .input(
      type({
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'full_section?': 'boolean',
        body: HealthCheckSchema,
      }),
    )
    .output(HealthCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationHealthchecksName: t.procedure
    .input(
      type({
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationHealthchecksParentNameHttpChecks: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(HttpChecksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationHealthchecksParentNameHttpChecks: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: HttpChecksSchema,
      }),
    )
    .output(HttpChecksSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationHealthchecksParentNameHttpChecksIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(HttpCheckSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationHealthchecksParentNameHttpChecksIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
        'via_socks4?': 'boolean',
      }),
    )
    .output(HttpCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationHealthchecksParentNameHttpChecksIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
        'via_socks4?': 'boolean',
      }),
    )
    .output(HttpCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationHealthchecksParentNameHttpChecksIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationHealthchecksParentNameTcpChecks: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(TcpChecksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationHealthchecksParentNameTcpChecks: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: TcpChecksSchema,
      }),
    )
    .output(TcpChecksSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationHealthchecksParentNameTcpChecksIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(TcpCheckSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationHealthchecksParentNameTcpChecksIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(TcpCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationHealthchecksParentNameTcpChecksIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(TcpCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationHealthchecksParentNameTcpChecksIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationHttpErrorsSections: t.procedure
    .input(type({ 'transaction_id?': 'string' }))
    .output(HttpErrorsSectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationHttpErrorsSections: t.procedure
    .input(
      type({
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        error_files: type(ErrorfileSchema).array(),
        'metadata?': type({ '[string]': type({}) }),
        name: type('string').and(/^[A-Za-z0-9-_]+$/),
      }),
    )
    .output(HttpErrorsSectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationHttpErrorsSectionsName: t.procedure
    .input(type({ name: 'string', 'transaction_id?': 'string' }))
    .output(HttpErrorsSectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationHttpErrorsSectionsName: t.procedure
    .input(
      type({
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        error_files: type(ErrorfileSchema).array(),
        'metadata?': type({ '[string]': type({}) }),
      }),
    )
    .output(HttpErrorsSectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationHttpErrorsSectionsName: t.procedure
    .input(
      type({
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationHttpHardenings: t.procedure
    .input(type({ 'transaction_id?': 'string' }))
    .output(HttpHardeningsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationHttpHardenings: t.procedure
    .input(
      type({
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
          .describe(
            'Name of the HTTP hardening profile. The reserved name "auto" cannot be declared.',
          ),
        'reject_content_length_leading_zero?': type("'on' | 'off'").describe(
          'Rejects a Content-Length value with a leading zero.',
        ),
        'reject_content_length_with_te?': type("'on' | 'off'").describe(
          'Rejects a message carrying both Content-Length and Transfer-Encoding.',
        ),
        'reject_ctl_in_header_trailer?': type("'on' | 'off'").describe(
          'Rejects control characters in header or trailer values.',
        ),
        'reject_duplicate_host_header?': type("'on' | 'off'").describe(
          'Rejects duplicate Host headers.',
        ),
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
      }),
    )
    .output(HttpHardeningSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationHttpHardeningsName: t.procedure
    .input(type({ name: 'string', 'transaction_id?': 'string' }))
    .output(HttpHardeningSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationHttpHardeningsName: t.procedure
    .input(
      type({
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
        'reject_content_length_leading_zero?': type("'on' | 'off'").describe(
          'Rejects a Content-Length value with a leading zero.',
        ),
        'reject_content_length_with_te?': type("'on' | 'off'").describe(
          'Rejects a message carrying both Content-Length and Transfer-Encoding.',
        ),
        'reject_ctl_in_header_trailer?': type("'on' | 'off'").describe(
          'Rejects control characters in header or trailer values.',
        ),
        'reject_duplicate_host_header?': type("'on' | 'off'").describe(
          'Rejects duplicate Host headers.',
        ),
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
      }),
    )
    .output(HttpHardeningSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationHttpHardeningsName: t.procedure
    .input(
      type({
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLogForwards: t.procedure
    .input(type({ 'transaction_id?': 'string', 'full_section?': 'boolean' }))
    .output(LogForwardsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationLogForwards: t.procedure
    .input(
      type({
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'full_section?': 'boolean',
        body: LogForwardSchema,
      }),
    )
    .output(LogForwardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLogForwardsName: t.procedure
    .input(type({ name: 'string', 'transaction_id?': 'string', 'full_section?': 'boolean' }))
    .output(LogForwardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationLogForwardsName: t.procedure
    .input(
      type({
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'full_section?': 'boolean',
        body: LogForwardSchema,
      }),
    )
    .output(LogForwardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationLogForwardsName: t.procedure
    .input(
      type({
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLogForwardsParentNameBinds: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(BindsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationLogForwardsParentNameBinds: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: BindSchema,
      }),
    )
    .output(BindSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLogForwardsParentNameBindsName: t.procedure
    .input(
      type({
        name: 'string',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(BindSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationLogForwardsParentNameBindsName: t.procedure
    .input(
      type({
        name: 'string',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: BindSchema,
      }),
    )
    .output(BindSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationLogForwardsParentNameBindsName: t.procedure
    .input(
      type({
        name: 'string',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLogForwardsParentNameDgramBinds: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(DgramBindsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationLogForwardsParentNameDgramBinds: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'address?': type('string').and(/^[^\s]+$/),
        'interface?': 'string',
        'metadata?': type({ '[string]': type({}) }),
        name: type('string').and(/^[^\s]+$/),
        'namespace?': 'string',
        'port?': 'number.integer >= 1 & number.integer <= 65535 | null',
        'port-range-end?': 'number.integer >= 1 & number.integer <= 65535 | null',
        'transparent?': 'boolean',
      }),
    )
    .output(DgramBindSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLogForwardsParentNameDgramBindsName: t.procedure
    .input(
      type({
        name: 'string',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(DgramBindSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationLogForwardsParentNameDgramBindsName: t.procedure
    .input(
      type({
        name: 'string',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'address?': type('string').and(/^[^\s]+$/),
        'interface?': 'string',
        'metadata?': type({ '[string]': type({}) }),
        'namespace?': 'string',
        'port?': 'number.integer >= 1 & number.integer <= 65535 | null',
        'port-range-end?': 'number.integer >= 1 & number.integer <= 65535 | null',
        'transparent?': 'boolean',
      }),
    )
    .output(DgramBindSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationLogForwardsParentNameDgramBindsName: t.procedure
    .input(
      type({
        name: 'string',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLogForwardsParentNameLogTargets: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(LogTargetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationLogForwardsParentNameLogTargets: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: LogTargetsSchema,
      }),
    )
    .output(LogTargetsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLogForwardsParentNameLogTargetsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(LogTargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationLogForwardsParentNameLogTargetsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
        'format?':
          "'local' | 'rfc3164' | 'rfc5424' | 'priority' | 'short' | 'timed' | 'iso' | 'raw'",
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
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationLogForwardsParentNameLogTargetsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
        'format?':
          "'local' | 'rfc3164' | 'rfc5424' | 'priority' | 'short' | 'timed' | 'iso' | 'raw'",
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
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationLogForwardsParentNameLogTargetsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLogProfiles: t.procedure
    .input(type({ 'transaction_id?': 'string' }))
    .output(LogProfilesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationLogProfiles: t.procedure
    .input(
      type({
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'log_tag?': type('string').describe(
          'Override syslog log tag set by other "log-tag" directives.',
        ),
        'metadata?': type({ '[string]': type({}) }),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Name of the logging profile.'),
        'steps?': LogProfileStepsSchema,
      }),
    )
    .output(LogProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLogProfilesName: t.procedure
    .input(type({ name: 'string', 'transaction_id?': 'string' }))
    .output(LogProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationLogProfilesName: t.procedure
    .input(
      type({
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'log_tag?': type('string').describe(
          'Override syslog log tag set by other "log-tag" directives.',
        ),
        'metadata?': type({ '[string]': type({}) }),
        'steps?': LogProfileStepsSchema,
      }),
    )
    .output(LogProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationLogProfilesName: t.procedure
    .input(
      type({
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLoggersSections: t.procedure
    .input(type({ 'transaction_id?': 'string', 'full_section?': 'boolean' }))
    .output(LoggersSectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationLoggersSections: t.procedure
    .input(
      type({
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'full_section?': 'boolean',
        body: LoggersSectionSchema,
      }),
    )
    .output(LoggersSectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLoggersSectionsName: t.procedure
    .input(type({ name: 'string', 'transaction_id?': 'string', 'full_section?': 'boolean' }))
    .output(LoggersSectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationLoggersSectionsName: t.procedure
    .input(
      type({
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'full_section?': 'boolean',
        body: LoggersSectionSchema,
      }),
    )
    .output(LoggersSectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationLoggersSectionsName: t.procedure
    .input(
      type({
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLoggersSectionsParentNameLogTargets: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(LogTargetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationLoggersSectionsParentNameLogTargets: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: LogTargetsSchema,
      }),
    )
    .output(LogTargetsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationLoggersSectionsParentNameLogTargetsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(LogTargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationLoggersSectionsParentNameLogTargetsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
        'format?':
          "'local' | 'rfc3164' | 'rfc5424' | 'priority' | 'short' | 'timed' | 'iso' | 'raw'",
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
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationLoggersSectionsParentNameLogTargetsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
        'format?':
          "'local' | 'rfc3164' | 'rfc5424' | 'priority' | 'short' | 'timed' | 'iso' | 'raw'",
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
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationLoggersSectionsParentNameLogTargetsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationMailerEntries: t.procedure
    .input(type({ mailers_section: 'string', 'transaction_id?': 'string' }))
    .output(MailerEntriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationMailerEntries: t.procedure
    .input(
      type({
        mailers_section: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        address: type('string').and(/^\S+$/),
        'metadata?': type({ '[string]': type({}) }),
        name: type('string').and(/^[A-Za-z0-9-_${}"]+$/),
        port: 'number.integer >= 1 & number.integer <= 65535',
      }),
    )
    .output(MailerEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationMailerEntriesName: t.procedure
    .input(type({ name: 'string', mailers_section: 'string', 'transaction_id?': 'string' }))
    .output(MailerEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationMailerEntriesName: t.procedure
    .input(
      type({
        name: 'string',
        mailers_section: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        address: type('string').and(/^\S+$/),
        'metadata?': type({ '[string]': type({}) }),
        port: 'number.integer >= 1 & number.integer <= 65535',
      }),
    )
    .output(MailerEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationMailerEntriesName: t.procedure
    .input(
      type({
        name: 'string',
        mailers_section: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationMailersSection: t.procedure
    .input(type({ 'transaction_id?': 'string', 'full_section?': 'boolean' }))
    .output(MailersSectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationMailersSection: t.procedure
    .input(
      type({
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'full_section?': 'boolean',
        body: MailersSectionSchema,
      }),
    )
    .output(MailersSectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationMailersSectionName: t.procedure
    .input(type({ name: 'string', 'transaction_id?': 'string', 'full_section?': 'boolean' }))
    .output(MailersSectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationMailersSectionName: t.procedure
    .input(
      type({
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'full_section?': 'boolean',
        body: MailersSectionSchema,
      }),
    )
    .output(MailersSectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationMailersSectionName: t.procedure
    .input(
      type({
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationNameservers: t.procedure
    .input(type({ resolver: 'string', 'transaction_id?': 'string' }))
    .output(NameserversSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationNameservers: t.procedure
    .input(
      type({
        resolver: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        address: type('string').and(/^[^\s]+$/),
        'metadata?': type({ '[string]': type({}) }),
        name: type('string').and(/^[A-Za-z0-9-_.:${}"]+$/),
        'port?': 'number.integer >= 1 & number.integer <= 65535 | null',
      }),
    )
    .output(NameserverSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationNameserversName: t.procedure
    .input(type({ name: 'string', resolver: 'string', 'transaction_id?': 'string' }))
    .output(NameserverSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationNameserversName: t.procedure
    .input(
      type({
        name: 'string',
        resolver: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        address: type('string').and(/^[^\s]+$/),
        'metadata?': type({ '[string]': type({}) }),
        'port?': 'number.integer >= 1 & number.integer <= 65535 | null',
      }),
    )
    .output(NameserverSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationNameserversName: t.procedure
    .input(
      type({
        name: 'string',
        resolver: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeerEntries: t.procedure
    .input(type({ peer_section: 'string', 'transaction_id?': 'string' }))
    .output(PeerEntriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationPeerEntries: t.procedure
    .input(
      type({
        peer_section: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        address: type('string').and(/^[^\s]+$/),
        'metadata?': type({ '[string]': type({}) }),
        name: type('string').and(/^[A-Za-z0-9-_.:${}"]+$/),
        port: 'number.integer >= 1 & number.integer <= 65535 | null',
        'shard?': 'number.integer',
      }),
    )
    .output(PeerEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeerEntriesName: t.procedure
    .input(type({ name: 'string', peer_section: 'string', 'transaction_id?': 'string' }))
    .output(PeerEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationPeerEntriesName: t.procedure
    .input(
      type({
        name: 'string',
        peer_section: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        address: type('string').and(/^[^\s]+$/),
        'metadata?': type({ '[string]': type({}) }),
        port: 'number.integer >= 1 & number.integer <= 65535 | null',
        'shard?': 'number.integer',
      }),
    )
    .output(PeerEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationPeerEntriesName: t.procedure
    .input(
      type({
        name: 'string',
        peer_section: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeerSection: t.procedure
    .input(type({ 'transaction_id?': 'string', 'full_section?': 'boolean' }))
    .output(PeerSectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationPeerSection: t.procedure
    .input(
      type({
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'full_section?': 'boolean',
        body: PeerSectionSchema,
      }),
    )
    .output(PeerSectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeerSectionName: t.procedure
    .input(type({ name: 'string', 'transaction_id?': 'string', 'full_section?': 'boolean' }))
    .output(PeerSectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationPeerSectionName: t.procedure
    .input(
      type({
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeersParentNameBinds: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(BindsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationPeersParentNameBinds: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: BindSchema,
      }),
    )
    .output(BindSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeersParentNameBindsName: t.procedure
    .input(
      type({
        name: 'string',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(BindSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationPeersParentNameBindsName: t.procedure
    .input(
      type({
        name: 'string',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: BindSchema,
      }),
    )
    .output(BindSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationPeersParentNameBindsName: t.procedure
    .input(
      type({
        name: 'string',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeersParentNameLogTargets: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(LogTargetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationPeersParentNameLogTargets: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: LogTargetsSchema,
      }),
    )
    .output(LogTargetsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeersParentNameLogTargetsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(LogTargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationPeersParentNameLogTargetsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
        'format?':
          "'local' | 'rfc3164' | 'rfc5424' | 'priority' | 'short' | 'timed' | 'iso' | 'raw'",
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
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationPeersParentNameLogTargetsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
        'format?':
          "'local' | 'rfc3164' | 'rfc5424' | 'priority' | 'short' | 'timed' | 'iso' | 'raw'",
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
      }),
    )
    .output(LogTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationPeersParentNameLogTargetsIndex: t.procedure
    .input(
      type({
        index: 'number.integer',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeersParentNameServers: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(ServersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationPeersParentNameServers: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: ServerSchema,
      }),
    )
    .output(ServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeersParentNameServersName: t.procedure
    .input(
      type({
        name: 'string',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(ServerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationPeersParentNameServersName: t.procedure
    .input(
      type({
        name: 'string',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: ServerSchema,
      }),
    )
    .output(ServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationPeersParentNameServersName: t.procedure
    .input(
      type({
        name: 'string',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeersParentNameTables: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(TablesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationPeersParentNameTables: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(TableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationPeersParentNameTablesName: t.procedure
    .input(
      type({
        name: 'string',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(TableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationPeersParentNameTablesName: t.procedure
    .input(
      type({
        name: 'string',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'expire?': type(type('string').and(/^\d+(ms|s|m|h|d)?$/)).or('null'),
        'metadata?': type({ '[string]': type({}) }),
        'no_purge?': 'boolean',
        'recv_only?': 'boolean',
        'size?': type('string').and(/^\d+(k|K|m|M|g|G)?$/),
        'store?': 'string',
        'type?': "'ip' | 'integer' | 'string' | 'binary'",
        'type_len?': 'number.integer | null',
        'write_to?': 'string | null',
      }),
    )
    .output(TableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationPeersParentNameTablesName: t.procedure
    .input(
      type({
        name: 'string',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationRaw: t.procedure
    .input(type({ 'transaction_id?': 'string', 'version?': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationRaw: t.procedure
    .input(
      type({
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'skip_version?': 'boolean',
        'skip_reload?': 'boolean',
        'only_validate?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationResolvers: t.procedure
    .input(type({ 'transaction_id?': 'string', 'full_section?': 'boolean' }))
    .output(ResolversSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationResolvers: t.procedure
    .input(
      type({
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'full_section?': 'boolean',
        body: ResolverSchema,
      }),
    )
    .output(ResolverSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationResolversName: t.procedure
    .input(type({ name: 'string', 'transaction_id?': 'string', 'full_section?': 'boolean' }))
    .output(ResolverSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationResolversName: t.procedure
    .input(
      type({
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'full_section?': 'boolean',
        body: ResolverSchema,
      }),
    )
    .output(ResolverSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationResolversName: t.procedure
    .input(
      type({
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationRings: t.procedure
    .input(type({ 'transaction_id?': 'string', 'full_section?': 'boolean' }))
    .output(RingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationRings: t.procedure
    .input(
      type({
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'full_section?': 'boolean',
        body: RingSchema,
      }),
    )
    .output(RingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationRingsName: t.procedure
    .input(type({ name: 'string', 'transaction_id?': 'string', 'full_section?': 'boolean' }))
    .output(RingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationRingsName: t.procedure
    .input(
      type({
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'full_section?': 'boolean',
        body: RingSchema,
      }),
    )
    .output(RingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationRingsName: t.procedure
    .input(
      type({
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationRingsParentNameServers: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(ServersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationRingsParentNameServers: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: ServerSchema,
      }),
    )
    .output(ServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationRingsParentNameServersName: t.procedure
    .input(
      type({
        name: 'string',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(ServerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationRingsParentNameServersName: t.procedure
    .input(
      type({
        name: 'string',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        body: ServerSchema,
      }),
    )
    .output(ServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationRingsParentNameServersName: t.procedure
    .input(
      type({
        name: 'string',
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationTraces: t.procedure
    .input(type({ 'transaction_id?': 'string', 'full_section?': 'boolean' }))
    .output(TracesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationTraces: t.procedure
    .input(
      type({
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'full_section?': 'boolean',
        'entries?': TraceEntriesSchema,
        'metadata?': type({ '[string]': type({}) }),
      }),
    )
    .output(TracesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationTraces: t.procedure
    .input(
      type({
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'entries?': TraceEntriesSchema,
        'metadata?': type({ '[string]': type({}) }),
      }),
    )
    .output(TracesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationTraces: t.procedure
    .input(
      type({
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationTracesEntries: t.procedure
    .input(
      type({
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'metadata?': type({ '[string]': type({}) }),
        trace: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Trace parameters'),
      }),
    )
    .output(TraceEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationTracesEntries: t.procedure
    .input(
      type({
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'metadata?': type({ '[string]': type({}) }),
        trace: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Trace parameters'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationUserlists: t.procedure
    .input(type({ 'transaction_id?': 'string', 'full_section?': 'boolean' }))
    .output(UserlistsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationUserlists: t.procedure
    .input(
      type({
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'full_section?': 'boolean',
        body: UserlistSchema,
      }),
    )
    .output(UserlistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationUserlistsName: t.procedure
    .input(type({ name: 'string', 'transaction_id?': 'string', 'full_section?': 'boolean' }))
    .output(UserlistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationUserlistsName: t.procedure
    .input(
      type({
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationUsers: t.procedure
    .input(type({ userlist: 'string', 'transaction_id?': 'string' }))
    .output(UsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyConfigurationUsers: t.procedure
    .input(
      type({
        userlist: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'groups?': 'string',
        'metadata?': type({ '[string]': type({}) }),
        password: 'string',
        secure_password: 'boolean',
        username: type('string').and(/^[A-Za-z0-9-_.:${}"]+$/),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationUsersUsername: t.procedure
    .input(type({ username: 'string', userlist: 'string', 'transaction_id?': 'string' }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyConfigurationUsersUsername: t.procedure
    .input(
      type({
        username: 'string',
        userlist: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
        'groups?': 'string',
        'metadata?': type({ '[string]': type({}) }),
        password: 'string',
        secure_password: 'boolean',
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyConfigurationUsersUsername: t.procedure
    .input(
      type({
        username: 'string',
        userlist: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyConfigurationVersion: t.procedure
    .input(type({ 'transaction_id?': 'string' }))
    .output(type('number.integer'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyReloads: t.procedure.output(ReloadsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyReloadsId: t.procedure
    .input(type({ id: type('string').and(/^\d{4}-\d{2}-\d{2}-\d+$/) }))
    .output(ReloadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntime: t.procedure.output(EndpointsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyRuntimeAcls: t.procedure.output(AclFilesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyRuntimeAclsId: t.procedure
    .input(type({ id: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }))
    .output(AclFileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeAclsParentNameEntries: t.procedure
    .input(type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }))
    .output(AclFilesEntriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyRuntimeAclsParentNameEntries: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        body: AclFilesEntriesSchema,
      }),
    )
    .output(AclFilesEntriesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyRuntimeAclsParentNameEntries: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'id?': 'string',
        'value?': 'string',
      }),
    )
    .output(AclFileEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeAclsParentNameEntriesId: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        id: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    )
    .output(AclFileEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyRuntimeAclsParentNameEntriesId: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        id: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeAcme: t.procedure.output(AcmeStatusSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putServicesHaproxyRuntimeAcme: t.procedure
    .input(type({ certificate: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeBackendsParentNameServers: t.procedure
    .input(type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }))
    .output(RuntimeServersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyRuntimeBackendsParentNameServers: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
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
      }),
    )
    .output(RuntimeAddServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeBackendsParentNameServersName: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    )
    .output(RuntimeServerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyRuntimeBackendsParentNameServersName: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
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
        'operational_state?': "'up' | 'down' | 'stopping'",
        'port?': 'number.integer >= 1 & number.integer <= 65535 | null',
        'srvrecord?': 'string',
        'use_ssl?': 'boolean',
        'uweight?': 'number.integer | null',
        'weight?': 'number.integer | null',
      }),
    )
    .output(RuntimeServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyRuntimeBackendsParentNameServersName: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeInfo: t.procedure.output(ProcessInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyRuntimeMaps: t.procedure
    .input(type({ 'include_unmanaged?': 'boolean' }))
    .output(MapsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeMapsName: t.procedure
    .input(type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }))
    .output(MapSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyRuntimeMapsName: t.procedure
    .input(
      type({
        name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'force_sync?': 'boolean',
        body: MapEntriesSchema,
      }),
    )
    .output(MapEntriesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyRuntimeMapsName: t.procedure
    .input(
      type({
        name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'forceDelete?': 'boolean',
        'force_sync?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeMapsParentNameEntries: t.procedure
    .input(type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }))
    .output(MapEntriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyRuntimeMapsParentNameEntries: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'force_sync?': 'boolean',
        body: MapEntriesSchema,
      }),
    )
    .output(MapEntriesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyRuntimeMapsParentNameEntries: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'force_sync?': 'boolean',
        'id?': 'string',
        'key?': 'string',
        'value?': 'string',
      }),
    )
    .output(MapEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeMapsParentNameEntriesId: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        id: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    )
    .output(MapEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyRuntimeMapsParentNameEntriesId: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        id: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'force_sync?': 'boolean',
        value: type('string').describe('Map value'),
      }),
    )
    .output(MapEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyRuntimeMapsParentNameEntriesId: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        id: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'force_sync?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeSslCaFiles: t.procedure.output(SslCaFilesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postServicesHaproxyRuntimeSslCaFiles: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyRuntimeSslCaFilesName: t.procedure
    .input(type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }))
    .output(SslCaFileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyRuntimeSslCaFilesName: t.procedure
    .input(type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyRuntimeSslCaFilesName: t.procedure
    .input(type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyRuntimeSslCaFilesNameEntries: t.procedure
    .input(type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }))
    .output(SslCertificateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeSslCaFilesNameEntriesIndex: t.procedure
    .input(type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/), index: 'number.integer >= 0' }))
    .output(SslCertificateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeSslCerts: t.procedure.output(SslCertificatesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postServicesHaproxyRuntimeSslCerts: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyRuntimeSslCertsName: t.procedure
    .input(type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }))
    .output(SslCertificateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyRuntimeSslCertsName: t.procedure
    .input(type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyRuntimeSslCertsName: t.procedure
    .input(type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeSslCrlFiles: t.procedure.output(SslCrlsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postServicesHaproxyRuntimeSslCrlFiles: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyRuntimeSslCrlFilesName: t.procedure
    .input(
      type({
        name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'index?': 'number.integer >= 1 | null',
      }),
    )
    .output(SslCrlEntriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyRuntimeSslCrlFilesName: t.procedure
    .input(type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyRuntimeSslCrlFilesName: t.procedure
    .input(type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeSslCrtLists: t.procedure.output(SslCrtListsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyRuntimeSslCrtListsEntries: t.procedure
    .input(type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }))
    .output(SslCrtListEntriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyRuntimeSslCrtListsEntries: t.procedure
    .input(
      type({
        name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'file?': 'string',
        'line_number?': 'number.integer >= 0',
        'sni_filter?': 'string[]',
        'ssl_bind_config?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyRuntimeSslCrtListsEntries: t.procedure
    .input(
      type({
        name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        cert_file: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'line_number?': 'number.integer >= 1 | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeStickTables: t.procedure.output(StickTablesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyRuntimeStickTablesName: t.procedure
    .input(type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }))
    .output(StickTableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyRuntimeStickTablesParentNameEntries: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'filter?': type('string').and(/^[^\r\n;#]+$/),
        'key?': type('string').and(/^[^\r\n;#]+$/),
        'count?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(StickTableEntriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyRuntimeStickTablesParentNameEntries: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        data_type: StickTableEntrySchema,
        key: type('string').and(/^[^\r\n;#]+$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySites: t.procedure
    .input(type({ 'transaction_id?': 'string' }))
    .output(SitesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxySites: t.procedure
    .input(
      type({
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
      }),
    )
    .output(SiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySitesName: t.procedure
    .input(type({ name: 'string', 'transaction_id?': 'string' }))
    .output(SiteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxySitesName: t.procedure
    .input(
      type({
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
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
        'service?': type({
          'http_connection_mode?':
            "'http-tunnel' | 'httpclose' | 'forced-close' | 'http-server-close' | 'http-keep-alive'",
          'listeners?': type(BindSchema).array(),
          'maxconn?': 'number.integer | null',
          'mode?': "'http' | 'tcp'",
        }),
      }),
    )
    .output(SiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxySitesName: t.procedure
    .input(
      type({
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoe: t.procedure.output(EndpointsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxySpoeParentNameVersion: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(type('number.integer'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFiles: t.procedure.output(SpoeFilesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postServicesHaproxySpoeSpoeFiles: t.procedure.output(type('string')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxySpoeSpoeFilesName: t.procedure
    .input(type({ name: 'string' }))
    .output(type({ 'data?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxySpoeSpoeFilesName: t.procedure
    .input(type({ name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesParentNameScopes: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
      }),
    )
    .output(SpoeScopesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxySpoeSpoeFilesParentNameScopes: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'transaction_id?': 'string',
        'version?': 'number.integer',
        body: SpoeScopeSchema,
      }),
    )
    .output(SpoeScopeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesParentNameScopesName: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        name: 'string',
        'transaction_id?': 'string',
      }),
    )
    .output(SpoeScopeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxySpoeSpoeFilesParentNameScopesName: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameAgents: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: 'string',
        'transaction_id?': 'string',
      }),
    )
    .output(SpoeAgentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameAgents: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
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
      }),
    )
    .output(SpoeAgentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameAgentsName: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: 'string',
        name: 'string',
        'transaction_id?': 'string',
      }),
    )
    .output(SpoeAgentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameAgentsName: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: 'string',
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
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
        'option_set-on-error?': type('string').and(/^[A-Za-z0-9-_.]+$/),
        'option_set-process-time?': type('string').and(/^[A-Za-z0-9-_.]+$/),
        'option_set-total-time?': type('string').and(/^[A-Za-z0-9-_.]+$/),
        'option_var-prefix?': type('string').and(/^[A-Za-z0-9-_.]+$/),
        'pipelining?': "'enabled' | 'disabled'",
        'processing_timeout?': 'number.integer',
        'register-var-names?': 'string',
        'send-frag-payload?': "'enabled' | 'disabled'",
        'use-backend?': 'string',
      }),
    )
    .output(SpoeAgentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameAgentsName: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: 'string',
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameGroups: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: 'string',
        'transaction_id?': 'string',
      }),
    )
    .output(SpoeGroupsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameGroups: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'messages?': 'string',
        name: 'string',
      }),
    )
    .output(SpoeGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameGroupsName: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: 'string',
        name: 'string',
        'transaction_id?': 'string',
      }),
    )
    .output(SpoeGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameGroupsName: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: 'string',
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'messages?': 'string',
      }),
    )
    .output(SpoeGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameGroupsName: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: 'string',
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameMessages: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: 'string',
        'transaction_id?': 'string',
      }),
    )
    .output(SpoeMessagesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameMessages: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'acl?': AclsSchema,
        'args?': 'string',
        'event?': type({
          'cond?': "'if' | 'unless'",
          'cond_test?': 'string',
          name: "'on-backend-http-request' | 'on-backend-tcp-request' | 'on-client-session' | 'on-frontend-http-request' | 'on-frontend-tcp-request' | 'on-http-response' | 'on-server-session' | 'on-tcp-response'",
        }),
        name: 'string',
      }),
    )
    .output(SpoeMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameMessagesName: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: 'string',
        name: 'string',
        'transaction_id?': 'string',
      }),
    )
    .output(SpoeMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameMessagesName: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: 'string',
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
        'acl?': AclsSchema,
        'args?': 'string',
        'event?': type({
          'cond?': "'if' | 'unless'",
          'cond_test?': 'string',
          name: "'on-backend-http-request' | 'on-backend-tcp-request' | 'on-client-session' | 'on-frontend-http-request' | 'on-frontend-tcp-request' | 'on-http-response' | 'on-server-session' | 'on-tcp-response'",
        }),
      }),
    )
    .output(SpoeMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxySpoeSpoeFilesParentNameScopesScopeNameMessagesName: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: 'string',
        name: 'string',
        'transaction_id?': 'string',
        'version?': 'number.integer',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesParentNameTransactions: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'status?': "'failed' | 'in_progress'",
      }),
    )
    .output(SpoeTransactionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxySpoeSpoeFilesParentNameTransactions: t.procedure
    .input(
      type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/), version: 'number.integer' }),
    )
    .output(SpoeTransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxySpoeSpoeFilesParentNameTransactionsId: t.procedure
    .input(type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/), id: 'string' }))
    .output(SpoeTransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxySpoeSpoeFilesParentNameTransactionsId: t.procedure
    .input(
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        id: 'string',
        'force_reload?': 'boolean',
      }),
    )
    .output(SpoeTransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxySpoeSpoeFilesParentNameTransactionsId: t.procedure
    .input(type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/), id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyStats: t.procedure.output(EndpointsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyStatsNative: t.procedure
    .input(
      type({
        'type?': "'frontend' | 'backend' | 'server'",
        'name?': 'string',
        'parent?': 'string',
      }),
    )
    .output(NativeStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyStorage: t.procedure.output(EndpointsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyStorageGeneral: t.procedure.output(GeneralFilesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postServicesHaproxyStorageGeneral: t.procedure.output(GeneralFileSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyStorageGeneralName: t.procedure.input(type({ name: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putServicesHaproxyStorageGeneralName: t.procedure
    .input(type({ name: 'string', 'skip_reload?': 'boolean', 'force_reload?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyStorageGeneralName: t.procedure
    .input(type({ name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyStorageMaps: t.procedure.output(MapsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postServicesHaproxyStorageMaps: t.procedure.output(MapSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyStorageMapsName: t.procedure.input(type({ name: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putServicesHaproxyStorageMapsName: t.procedure
    .input(type({ name: 'string', 'skip_reload?': 'boolean', 'force_reload?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyStorageMapsName: t.procedure.input(type({ name: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesHaproxyStorageSslCertificates: t.procedure.output(SslCertificatesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postServicesHaproxyStorageSslCertificates: t.procedure
    .input(type({ 'skip_reload?': 'boolean', 'force_reload?': 'boolean' }))
    .output(SslCertificateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyStorageSslCertificatesName: t.procedure
    .input(type({ name: 'string' }))
    .output(SslCertificateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyStorageSslCertificatesName: t.procedure
    .input(type({ name: 'string', 'skip_reload?': 'boolean', 'force_reload?': 'boolean' }))
    .output(SslCertificateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyStorageSslCertificatesName: t.procedure
    .input(type({ name: 'string', 'skip_reload?': 'boolean', 'force_reload?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyStorageSslCrtLists: t.procedure.output(SslCrtListFilesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postServicesHaproxyStorageSslCrtLists: t.procedure
    .input(type({ 'force_reload?': 'boolean' }))
    .output(SslCrtListFileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyStorageSslCrtListsName: t.procedure
    .input(type({ name: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyStorageSslCrtListsName: t.procedure
    .input(type({ name: 'string', 'skip_reload?': 'boolean', 'force_reload?': 'boolean' }))
    .output(SslCrtListFileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyStorageSslCrtListsName: t.procedure
    .input(type({ name: 'string', 'skip_reload?': 'boolean', 'force_reload?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyStorageSslCrtListsNameEntries: t.procedure
    .input(type({ name: 'string' }))
    .output(SslCrtListEntriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyStorageSslCrtListsNameEntries: t.procedure
    .input(
      type({
        name: 'string',
        'force_reload?': 'boolean',
        'file?': 'string',
        'line_number?': 'number.integer >= 0',
        'sni_filter?': 'string[]',
        'ssl_bind_config?': 'string',
      }),
    )
    .output(SslCrtListEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyStorageSslCrtListsNameEntries: t.procedure
    .input(
      type({
        name: 'string',
        certificate: 'string',
        line_number: 'number.integer >= 0',
        'force_reload?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyTransactions: t.procedure
    .input(type({ 'status?': "'failed' | 'in_progress'" }))
    .output(TransactionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesHaproxyTransactions: t.procedure
    .input(type({ version: 'number.integer' }))
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesHaproxyTransactionsId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesHaproxyTransactionsId: t.procedure
    .input(type({ id: 'string', 'force_reload?': 'boolean' }))
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesHaproxyTransactionsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
