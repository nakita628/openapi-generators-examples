import { Elysia, t } from 'elysia'
import {
  AclSchema,
  AclFileSchema,
  AclFileEntrySchema,
  AclFilesSchema,
  AclFilesEntriesSchema,
  AclsSchema,
  AcmeCertificateStatusSchema,
  AcmeProviderSchema,
  AcmeProvidersSchema,
  AcmeStatusSchema,
  BackendSchema,
  BackendBaseSchema,
  BackendSwitchingRuleSchema,
  BackendSwitchingRulesSchema,
  BackendsSchema,
  BalanceSchema,
  BindSchema,
  BindParamsSchema,
  BindsSchema,
  CacheSchema,
  CachesSchema,
  CaptureSchema,
  CapturesSchema,
  CompressionSchema,
  ConfigStickTableSchema,
  CookieSchema,
  CrtLoadSchema,
  CrtLoadsSchema,
  CrtStoreSchema,
  CrtStoreBaseSchema,
  CrtStoresSchema,
  DebugOptionsSchema,
  DefaultBindSchema,
  DefaultServerSchema,
  DefaultsSchema,
  DefaultsBaseSchema,
  DefaultsSectionsSchema,
  DeviceAtlasOptionsSchema,
  DgramBindSchema,
  DgramBindsSchema,
  EmailAlertSchema,
  EndpointSchema,
  EndpointsSchema,
  EnvironmentOptionsSchema,
  ErrorSchema,
  ErrorfileSchema,
  ErrorfilesSchema,
  ErrorlocSchema,
  FcgiAppSchema,
  FcgiAppBaseSchema,
  FcgiAppsSchema,
  FcgiLogStderrSchema,
  FcgiPassHeaderSchema,
  FcgiSetParamSchema,
  FiftyOneDegreesOptionsSchema,
  FilterSchema,
  FilterConfigSchema,
  FilterConfigsSchema,
  FilterRuleSchema,
  FilterRulesSchema,
  FilterSelectorSchema,
  FilterSequenceSchema,
  FilterSequenceRuleSchema,
  FilterSequencesSchema,
  FiltersSchema,
  ForceBeSwitchSchema,
  ForceBeSwitchesSchema,
  ForwardedSchema,
  ForwardforSchema,
  FrontendSchema,
  FrontendBaseSchema,
  FrontendsSchema,
  GeneralFileSchema,
  GeneralFilesSchema,
  GlobalSchema,
  GlobalBaseSchema,
  GroupSchema,
  GroupsSchema,
  HashTypeSchema,
  HealthCheckSchema,
  HealthChecksSchema,
  HttpAfterResponseRuleSchema,
  HttpAfterResponseRulesSchema,
  HttpCheckSchema,
  HttpChecksSchema,
  HttpClientOptionsSchema,
  HttpCodesSchema,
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
  HttpchkParamsSchema,
  JwtOptionsSchema,
  LogForwardSchema,
  LogForwardBaseSchema,
  LogForwardsSchema,
  LogProfileSchema,
  LogProfileStepSchema,
  LogProfileStepsSchema,
  LogProfilesSchema,
  LogTargetSchema,
  LogTargetsSchema,
  LoggersSectionSchema,
  LoggersSectionBaseSchema,
  LoggersSectionsSchema,
  LuaOptionsSchema,
  MailerEntriesSchema,
  MailerEntrySchema,
  MailersSectionSchema,
  MailersSectionBaseSchema,
  MailersSectionsSchema,
  MapSchema,
  MapEntriesSchema,
  MapEntrySchema,
  MapsSchema,
  MonitorFailSchema,
  MonitorUriSchema,
  MysqlCheckParamsSchema,
  NameserverSchema,
  NameserversSchema,
  NativeStatSchema,
  NativeStatStatsSchema,
  NativeStatsSchema,
  OcspUpdateOptionsSchema,
  OriginaltoSchema,
  PeerEntriesSchema,
  PeerEntrySchema,
  PeerSectionSchema,
  PeerSectionBaseSchema,
  PeerSectionsSchema,
  PerformanceOptionsSchema,
  PersistRuleSchema,
  PgsqlCheckParamsSchema,
  ProcessInfoSchema,
  ProcessInfoItemSchema,
  QuicInitialRuleSchema,
  QuicInitialRulesSchema,
  RedispatchSchema,
  ReloadSchema,
  ReloadsSchema,
  ResolverSchema,
  ResolverBaseSchema,
  ResolversSchema,
  ReturnHeaderSchema,
  RingSchema,
  RingBaseSchema,
  RingsSchema,
  RuntimeAddServerSchema,
  RuntimeServerSchema,
  RuntimeServersSchema,
  ServerSchema,
  ServerParamsSchema,
  ServerSwitchingRuleSchema,
  ServerSwitchingRulesSchema,
  ServerTemplateSchema,
  ServerTemplatesSchema,
  ServersSchema,
  SiteSchema,
  SitesSchema,
  SmtpchkParamsSchema,
  SourceSchema,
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
  SslCrlSchema,
  SslCrlEntriesSchema,
  SslCrlEntrySchema,
  SslCrlsSchema,
  SslCrtListSchema,
  SslCrtListEntriesSchema,
  SslCrtListEntrySchema,
  SslCrtListFileSchema,
  SslCrtListFilesSchema,
  SslCrtListsSchema,
  SslFrontUseSchema,
  SslFrontUsesSchema,
  SslOptionsSchema,
  StatsAuthSchema,
  StatsHttpRequestSchema,
  StatsOptionsSchema,
  StickRuleSchema,
  StickRulesSchema,
  StickTableSchema,
  StickTableEntriesSchema,
  StickTableEntrySchema,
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
  TuneBufferOptionsSchema,
  TuneLuaOptionsSchema,
  TuneOptionsSchema,
  TuneQuicOptionsSchema,
  TuneSslOptionsSchema,
  TuneVarsOptionsSchema,
  TuneZlibOptionsSchema,
  UseSmallBuffersSchema,
  UserSchema,
  UserlistSchema,
  UserlistBaseSchema,
  UserlistsSchema,
  UsersSchema,
  WurflOptionsSchema,
} from '../../components/schemas'
import { ServicesModel } from './model'

export const services = new Elysia()
  .model({
    Acl: AclSchema,
    AclFile: AclFileSchema,
    AclFileEntry: AclFileEntrySchema,
    AclFiles: AclFilesSchema,
    AclFilesEntries: AclFilesEntriesSchema,
    Acls: AclsSchema,
    AcmeCertificateStatus: AcmeCertificateStatusSchema,
    AcmeProvider: AcmeProviderSchema,
    AcmeProviders: AcmeProvidersSchema,
    AcmeStatus: AcmeStatusSchema,
    Backend: BackendSchema,
    BackendBase: BackendBaseSchema,
    BackendSwitchingRule: BackendSwitchingRuleSchema,
    BackendSwitchingRules: BackendSwitchingRulesSchema,
    Backends: BackendsSchema,
    Balance: BalanceSchema,
    Bind: BindSchema,
    BindParams: BindParamsSchema,
    Binds: BindsSchema,
    Cache: CacheSchema,
    Caches: CachesSchema,
    Capture: CaptureSchema,
    Captures: CapturesSchema,
    Compression: CompressionSchema,
    ConfigStickTable: ConfigStickTableSchema,
    Cookie: CookieSchema,
    CrtLoad: CrtLoadSchema,
    CrtLoads: CrtLoadsSchema,
    CrtStore: CrtStoreSchema,
    CrtStoreBase: CrtStoreBaseSchema,
    CrtStores: CrtStoresSchema,
    DebugOptions: DebugOptionsSchema,
    DefaultBind: DefaultBindSchema,
    DefaultServer: DefaultServerSchema,
    Defaults: DefaultsSchema,
    DefaultsBase: DefaultsBaseSchema,
    DefaultsSections: DefaultsSectionsSchema,
    DeviceAtlasOptions: DeviceAtlasOptionsSchema,
    DgramBind: DgramBindSchema,
    DgramBinds: DgramBindsSchema,
    EmailAlert: EmailAlertSchema,
    Endpoint: EndpointSchema,
    Endpoints: EndpointsSchema,
    EnvironmentOptions: EnvironmentOptionsSchema,
    Error: ErrorSchema,
    Errorfile: ErrorfileSchema,
    Errorfiles: ErrorfilesSchema,
    Errorloc: ErrorlocSchema,
    FcgiApp: FcgiAppSchema,
    FcgiAppBase: FcgiAppBaseSchema,
    FcgiApps: FcgiAppsSchema,
    FcgiLogStderr: FcgiLogStderrSchema,
    FcgiPassHeader: FcgiPassHeaderSchema,
    FcgiSetParam: FcgiSetParamSchema,
    FiftyOneDegreesOptions: FiftyOneDegreesOptionsSchema,
    Filter: FilterSchema,
    FilterConfig: FilterConfigSchema,
    FilterConfigs: FilterConfigsSchema,
    FilterRule: FilterRuleSchema,
    FilterRules: FilterRulesSchema,
    FilterSelector: FilterSelectorSchema,
    FilterSequence: FilterSequenceSchema,
    FilterSequenceRule: FilterSequenceRuleSchema,
    FilterSequences: FilterSequencesSchema,
    Filters: FiltersSchema,
    ForceBeSwitch: ForceBeSwitchSchema,
    ForceBeSwitches: ForceBeSwitchesSchema,
    Forwarded: ForwardedSchema,
    Forwardfor: ForwardforSchema,
    Frontend: FrontendSchema,
    FrontendBase: FrontendBaseSchema,
    Frontends: FrontendsSchema,
    GeneralFile: GeneralFileSchema,
    GeneralFiles: GeneralFilesSchema,
    Global: GlobalSchema,
    GlobalBase: GlobalBaseSchema,
    Group: GroupSchema,
    Groups: GroupsSchema,
    HashType: HashTypeSchema,
    HealthCheck: HealthCheckSchema,
    HealthChecks: HealthChecksSchema,
    HttpAfterResponseRule: HttpAfterResponseRuleSchema,
    HttpAfterResponseRules: HttpAfterResponseRulesSchema,
    HttpCheck: HttpCheckSchema,
    HttpChecks: HttpChecksSchema,
    HttpClientOptions: HttpClientOptionsSchema,
    HttpCodes: HttpCodesSchema,
    HttpErrorRule: HttpErrorRuleSchema,
    HttpErrorRules: HttpErrorRulesSchema,
    HttpErrorsSection: HttpErrorsSectionSchema,
    HttpErrorsSections: HttpErrorsSectionsSchema,
    HttpHardening: HttpHardeningSchema,
    HttpHardenings: HttpHardeningsSchema,
    HttpRequestRule: HttpRequestRuleSchema,
    HttpRequestRules: HttpRequestRulesSchema,
    HttpResponseRule: HttpResponseRuleSchema,
    HttpResponseRules: HttpResponseRulesSchema,
    HttpchkParams: HttpchkParamsSchema,
    JwtOptions: JwtOptionsSchema,
    LogForward: LogForwardSchema,
    LogForwardBase: LogForwardBaseSchema,
    LogForwards: LogForwardsSchema,
    LogProfile: LogProfileSchema,
    LogProfileStep: LogProfileStepSchema,
    LogProfileSteps: LogProfileStepsSchema,
    LogProfiles: LogProfilesSchema,
    LogTarget: LogTargetSchema,
    LogTargets: LogTargetsSchema,
    LoggersSection: LoggersSectionSchema,
    LoggersSectionBase: LoggersSectionBaseSchema,
    LoggersSections: LoggersSectionsSchema,
    LuaOptions: LuaOptionsSchema,
    MailerEntries: MailerEntriesSchema,
    MailerEntry: MailerEntrySchema,
    MailersSection: MailersSectionSchema,
    MailersSectionBase: MailersSectionBaseSchema,
    MailersSections: MailersSectionsSchema,
    Map: MapSchema,
    MapEntries: MapEntriesSchema,
    MapEntry: MapEntrySchema,
    Maps: MapsSchema,
    MonitorFail: MonitorFailSchema,
    MonitorUri: MonitorUriSchema,
    MysqlCheckParams: MysqlCheckParamsSchema,
    Nameserver: NameserverSchema,
    Nameservers: NameserversSchema,
    NativeStat: NativeStatSchema,
    NativeStatStats: NativeStatStatsSchema,
    NativeStats: NativeStatsSchema,
    OcspUpdateOptions: OcspUpdateOptionsSchema,
    Originalto: OriginaltoSchema,
    PeerEntries: PeerEntriesSchema,
    PeerEntry: PeerEntrySchema,
    PeerSection: PeerSectionSchema,
    PeerSectionBase: PeerSectionBaseSchema,
    PeerSections: PeerSectionsSchema,
    PerformanceOptions: PerformanceOptionsSchema,
    PersistRule: PersistRuleSchema,
    PgsqlCheckParams: PgsqlCheckParamsSchema,
    ProcessInfo: ProcessInfoSchema,
    ProcessInfoItem: ProcessInfoItemSchema,
    QuicInitialRule: QuicInitialRuleSchema,
    QuicInitialRules: QuicInitialRulesSchema,
    Redispatch: RedispatchSchema,
    Reload: ReloadSchema,
    Reloads: ReloadsSchema,
    Resolver: ResolverSchema,
    ResolverBase: ResolverBaseSchema,
    Resolvers: ResolversSchema,
    ReturnHeader: ReturnHeaderSchema,
    Ring: RingSchema,
    RingBase: RingBaseSchema,
    Rings: RingsSchema,
    RuntimeAddServer: RuntimeAddServerSchema,
    RuntimeServer: RuntimeServerSchema,
    RuntimeServers: RuntimeServersSchema,
    Server: ServerSchema,
    ServerParams: ServerParamsSchema,
    ServerSwitchingRule: ServerSwitchingRuleSchema,
    ServerSwitchingRules: ServerSwitchingRulesSchema,
    ServerTemplate: ServerTemplateSchema,
    ServerTemplates: ServerTemplatesSchema,
    Servers: ServersSchema,
    Site: SiteSchema,
    Sites: SitesSchema,
    SmtpchkParams: SmtpchkParamsSchema,
    Source: SourceSchema,
    SpoeAgent: SpoeAgentSchema,
    SpoeAgents: SpoeAgentsSchema,
    SpoeFiles: SpoeFilesSchema,
    SpoeGroup: SpoeGroupSchema,
    SpoeGroups: SpoeGroupsSchema,
    SpoeMessage: SpoeMessageSchema,
    SpoeMessages: SpoeMessagesSchema,
    SpoeScope: SpoeScopeSchema,
    SpoeScopes: SpoeScopesSchema,
    SpoeTransaction: SpoeTransactionSchema,
    SpoeTransactions: SpoeTransactionsSchema,
    SslCaFile: SslCaFileSchema,
    SslCaFiles: SslCaFilesSchema,
    SslCertificate: SslCertificateSchema,
    SslCertificates: SslCertificatesSchema,
    SslCrl: SslCrlSchema,
    SslCrlEntries: SslCrlEntriesSchema,
    SslCrlEntry: SslCrlEntrySchema,
    SslCrls: SslCrlsSchema,
    SslCrtList: SslCrtListSchema,
    SslCrtListEntries: SslCrtListEntriesSchema,
    SslCrtListEntry: SslCrtListEntrySchema,
    SslCrtListFile: SslCrtListFileSchema,
    SslCrtListFiles: SslCrtListFilesSchema,
    SslCrtLists: SslCrtListsSchema,
    SslFrontUse: SslFrontUseSchema,
    SslFrontUses: SslFrontUsesSchema,
    SslOptions: SslOptionsSchema,
    StatsAuth: StatsAuthSchema,
    StatsHttpRequest: StatsHttpRequestSchema,
    StatsOptions: StatsOptionsSchema,
    StickRule: StickRuleSchema,
    StickRules: StickRulesSchema,
    StickTable: StickTableSchema,
    StickTableEntries: StickTableEntriesSchema,
    StickTableEntry: StickTableEntrySchema,
    StickTables: StickTablesSchema,
    Table: TableSchema,
    Tables: TablesSchema,
    TcpCheck: TcpCheckSchema,
    TcpChecks: TcpChecksSchema,
    TcpRequestRule: TcpRequestRuleSchema,
    TcpRequestRules: TcpRequestRulesSchema,
    TcpResponseRule: TcpResponseRuleSchema,
    TcpResponseRules: TcpResponseRulesSchema,
    TraceEntries: TraceEntriesSchema,
    TraceEntry: TraceEntrySchema,
    Traces: TracesSchema,
    Transaction: TransactionSchema,
    Transactions: TransactionsSchema,
    TuneBufferOptions: TuneBufferOptionsSchema,
    TuneLuaOptions: TuneLuaOptionsSchema,
    TuneOptions: TuneOptionsSchema,
    TuneQuicOptions: TuneQuicOptionsSchema,
    TuneSslOptions: TuneSslOptionsSchema,
    TuneVarsOptions: TuneVarsOptionsSchema,
    TuneZlibOptions: TuneZlibOptionsSchema,
    UseSmallBuffers: UseSmallBuffersSchema,
    User: UserSchema,
    Userlist: UserlistSchema,
    UserlistBase: UserlistBaseSchema,
    Userlists: UserlistsSchema,
    Users: UsersSchema,
    WurflOptions: WurflOptionsSchema,
  })
  .get('/services', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Endpoints', default: 'Error' },
    detail: {
      tags: ['Discovery'],
      summary: 'Return list of service endpoints',
      description: 'Returns a list of API managed services endpoints.',
      operationId: 'getServicesEndpoints',
    },
  })
  .get('/services/haproxy', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Endpoints', default: 'Error' },
    detail: {
      tags: ['Discovery'],
      summary: 'Return list of HAProxy related endpoints',
      description: 'Returns a list of HAProxy related endpoints.',
      operationId: 'getHaproxyEndpoints',
    },
  })
  .get('/services/haproxy/configuration', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Endpoints', default: 'Error' },
    detail: {
      tags: ['Discovery'],
      summary: 'Return list of HAProxy advanced configuration endpoints',
      description:
        'Returns a list of endpoints to be used for advanced configuration of HAProxy objects.',
      operationId: 'getConfigurationEndpoints',
    },
  })
  .get('/services/haproxy/configuration/acme', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.getAcmeProvidersQuery,
    response: { 200: 'AcmeProviders', default: 'Error' },
    detail: {
      tags: ['Acme'],
      summary: 'Return an array of ACME providers',
      description: 'Returns an array of all configured ACME providers.',
      operationId: 'getAcmeProviders',
    },
  })
  .post('/services/haproxy/configuration/acme', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.createAcmeProviderQuery,
    body: 'AcmeProvider',
    response: {
      201: 'AcmeProvider',
      202: 'AcmeProvider',
      400: 'Error',
      409: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Acme'],
      summary: 'Add an ACME provider',
      description: 'Adds a new ACME provider to the configuration file.',
      operationId: 'createAcmeProvider',
    },
  })
  .get('/services/haproxy/configuration/acme/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getAcmeProviderParams,
    query: ServicesModel.getAcmeProviderQuery,
    response: { 200: 'AcmeProvider', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Acme'],
      summary: 'Return an ACME provider',
      description: 'Returns one ACME provider configuration by its name.',
      operationId: 'getAcmeProvider',
    },
  })
  .put('/services/haproxy/configuration/acme/:name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.editAcmeProviderParams,
    query: ServicesModel.editAcmeProviderQuery,
    body: 'AcmeProvider',
    response: {
      200: 'AcmeProvider',
      202: 'AcmeProvider',
      400: 'Error',
      404: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Acme'],
      summary: 'Replace an ACME provider',
      description: 'Replaces an ACME provider configuration by its name.',
      operationId: 'editAcmeProvider',
    },
  })
  .delete('/services/haproxy/configuration/acme/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deleteAcmeProviderParams,
    query: ServicesModel.deleteAcmeProviderQuery,
    response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Acme'],
      summary: 'Delete an ACME provider',
      description: 'Deletes an ACME provider from the configuration by its name.',
      operationId: 'deleteAcmeProvider',
    },
  })
  .get('/services/haproxy/configuration/backends', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.getBackendsQuery,
    response: { 200: 'Backends', default: 'Error' },
    detail: {
      tags: ['Backend'],
      summary: 'Return an array of backends',
      description: 'Returns an array of all configured backends.',
      operationId: 'getBackends',
    },
  })
  .post('/services/haproxy/configuration/backends', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.createBackendQuery,
    body: 'Backend',
    response: { 201: 'Backend', 202: 'Backend', 400: 'Error', 409: 'Error', default: 'Error' },
    detail: {
      tags: ['Backend'],
      summary: 'Add a backend',
      description: 'Adds a new backend to the configuration file.',
      operationId: 'createBackend',
    },
  })
  .get('/services/haproxy/configuration/backends/:parent_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getBackendParams,
    query: ServicesModel.getBackendQuery,
    response: { 200: 'Backend', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Backend'],
      summary: 'Return a backend',
      description: 'Returns one backend configuration by its name.',
      operationId: 'getBackend',
    },
  })
  .put('/services/haproxy/configuration/backends/:parent_name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.replaceBackendParams,
    query: ServicesModel.replaceBackendQuery,
    body: 'Backend',
    response: { 200: 'Backend', 202: 'Backend', 400: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Backend'],
      summary: 'Replace a backend',
      description: 'Replaces a backend configuration by its name.',
      operationId: 'replaceBackend',
    },
  })
  .delete('/services/haproxy/configuration/backends/:parent_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deleteBackendParams,
    query: ServicesModel.deleteBackendQuery,
    response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Backend'],
      summary: 'Delete a backend',
      description: 'Deletes a backend from the configuration by its name.',
      operationId: 'deleteBackend',
    },
  })
  .get('/services/haproxy/configuration/backends/:parent_name/acls', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getAllAclBackendParams,
    query: ServicesModel.getAllAclBackendQuery,
    response: { 200: 'Acls', default: 'Error' },
    detail: {
      tags: ['ACL'],
      summary: 'Return an array of all ACL lines',
      description: 'Returns all ACL lines that are configured in specified Backend.',
      operationId: 'getAllAclBackend',
    },
  })
  .put(
    '/services/haproxy/configuration/backends/:parent_name/acls',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllAclBackendParams,
      query: ServicesModel.replaceAllAclBackendQuery,
      body: 'Acls',
      response: { 200: 'Acls', 202: 'Acls', 400: 'Error', default: 'Error' },
      detail: {
        tags: ['ACL'],
        summary: 'Replace an ACL list',
        description:
          'Replaces a whole list of ACLs with the list given in parameter for the specified Backend.',
        operationId: 'replaceAllAclBackend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/acls/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAclBackendParams,
      query: ServicesModel.getAclBackendQuery,
      response: { 200: 'Acl', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['ACL'],
        summary: 'Return one ACL line',
        description: 'Returns one ACL line configuration by its index in the specified Backend.',
        operationId: 'getAclBackend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/acls/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAclBackendParams,
      query: ServicesModel.replaceAclBackendQuery,
      body: 'Acl',
      response: { 200: 'Acl', 202: 'Acl', 400: 'Error', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['ACL'],
        summary: 'Replace a ACL line',
        description: 'Replaces a ACL line configuration by its index in the specified Backend.',
        operationId: 'replaceAclBackend',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/acls/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createAclBackendParams,
      query: ServicesModel.createAclBackendQuery,
      body: 'Acl',
      response: { 201: 'Acl', 202: 'Acl', 400: 'Error', 409: 'Error', default: 'Error' },
      detail: {
        tags: ['ACL'],
        summary: 'Add a new ACL line',
        description: 'Adds a new ACL line of the specified type in the specified Backend.',
        operationId: 'createAclBackend',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/acls/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteAclBackendParams,
      query: ServicesModel.deleteAclBackendQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['ACL'],
        summary: 'Delete a ACL line',
        description: 'Deletes a ACL line configuration by its index from the specified Backend.',
        operationId: 'deleteAclBackend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/filter_configs',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllFilterConfigBackendParams,
      query: ServicesModel.getAllFilterConfigBackendQuery,
      response: { 200: 'FilterConfigs', default: 'Error' },
      detail: {
        tags: ['FilterConfig'],
        summary: 'Return an array of all Filter Configs',
        description: 'Returns all Filter Configs that are configured in specified Backend.',
        operationId: 'getAllFilterConfigBackend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/filter_configs',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllFilterConfigBackendParams,
      query: ServicesModel.replaceAllFilterConfigBackendQuery,
      body: 'FilterConfigs',
      response: { 200: 'FilterConfigs', 202: 'FilterConfigs', 400: 'Error', default: 'Error' },
      detail: {
        tags: ['FilterConfig'],
        summary: 'Replace a Filter Config list',
        description: 'Replaces a whole list of Filter Configs with the list given in parameter',
        operationId: 'replaceAllFilterConfigBackend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/filter_configs/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getFilterConfigBackendParams,
      query: ServicesModel.getFilterConfigBackendQuery,
      response: { 200: 'FilterConfig', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['FilterConfig'],
        summary: 'Return one Filter Config',
        description:
          "Returns one Filter Config configuration by it's index in the specified Backend.",
        operationId: 'getFilterConfigBackend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/filter_configs/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceFilterConfigBackendParams,
      query: ServicesModel.replaceFilterConfigBackendQuery,
      body: 'FilterConfig',
      response: {
        200: 'FilterConfig',
        202: 'FilterConfig',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['FilterConfig'],
        summary: 'Replace a Filter Config',
        description:
          "Replaces a Filter Config configuration by it's index in the specified Backend.",
        operationId: 'replaceFilterConfigBackend',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/filter_configs/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createFilterConfigBackendParams,
      query: ServicesModel.createFilterConfigBackendQuery,
      body: 'FilterConfig',
      response: {
        201: 'FilterConfig',
        202: 'FilterConfig',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['FilterConfig'],
        summary: 'Add a new Filter Config',
        description: 'Adds a new Filter Config of the specified class in the specified Backend.',
        operationId: 'createFilterConfigBackend',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/filter_configs/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteFilterConfigBackendParams,
      query: ServicesModel.deleteFilterConfigBackendQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['FilterConfig'],
        summary: 'Delete a Filter Config',
        description:
          "Deletes a Filter Config configuration by it's index from the specified Backend.",
        operationId: 'deleteFilterConfigBackend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/filter_rules',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllFilterRuleBackendParams,
      query: ServicesModel.getAllFilterRuleBackendQuery,
      response: { 200: 'FilterRules', default: 'Error' },
      detail: {
        tags: ['FilterRule'],
        summary: 'Return an array of all Filter Rules',
        description: 'Returns all Filter Rules that are configured in specified Backend.',
        operationId: 'getAllFilterRuleBackend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/filter_rules',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllFilterRuleBackendParams,
      query: ServicesModel.replaceAllFilterRuleBackendQuery,
      body: 'FilterRules',
      response: { 200: 'FilterRules', 202: 'FilterRules', 400: 'Error', default: 'Error' },
      detail: {
        tags: ['FilterRule'],
        summary: 'Replace a Filter Rule list',
        description: 'Replaces a whole list of Filter Rules with the list given in parameter',
        operationId: 'replaceAllFilterRuleBackend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/filter_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getFilterRuleBackendParams,
      query: ServicesModel.getFilterRuleBackendQuery,
      response: { 200: 'FilterRule', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['FilterRule'],
        summary: 'Return one Filter Rule',
        description:
          "Returns one Filter Rule configuration by it's index in the specified Backend.",
        operationId: 'getFilterRuleBackend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/filter_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceFilterRuleBackendParams,
      query: ServicesModel.replaceFilterRuleBackendQuery,
      body: 'FilterRule',
      response: {
        200: 'FilterRule',
        202: 'FilterRule',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['FilterRule'],
        summary: 'Replace a Filter Rule',
        description: "Replaces a Filter Rule configuration by it's index in the specified Backend.",
        operationId: 'replaceFilterRuleBackend',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/filter_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createFilterRuleBackendParams,
      query: ServicesModel.createFilterRuleBackendQuery,
      body: 'FilterRule',
      response: {
        201: 'FilterRule',
        202: 'FilterRule',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['FilterRule'],
        summary: 'Add a new Filter Rule',
        description: 'Adds a new Filter Rule in the specified Backend.',
        operationId: 'createFilterRuleBackend',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/filter_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteFilterRuleBackendParams,
      query: ServicesModel.deleteFilterRuleBackendQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['FilterRule'],
        summary: 'Delete a Filter Rule',
        description:
          "Deletes a Filter Rule configuration by it's index from the specified Backend.",
        operationId: 'deleteFilterRuleBackend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/filter_sequences',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllFilterSequenceBackendParams,
      query: ServicesModel.getAllFilterSequenceBackendQuery,
      response: { 200: 'FilterSequences', default: 'Error' },
      detail: {
        tags: ['FilterSequence'],
        summary: 'Return an array of all Filter Sequences',
        description: 'Returns all Filter Sequences that are configured in specified Backend.',
        operationId: 'getAllFilterSequenceBackend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/filter_sequences',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllFilterSequenceBackendParams,
      query: ServicesModel.replaceAllFilterSequenceBackendQuery,
      body: 'FilterSequences',
      response: { 200: 'FilterSequences', 202: 'FilterSequences', 400: 'Error', default: 'Error' },
      detail: {
        tags: ['FilterSequence'],
        summary: 'Replace a Filter Sequence list',
        description: 'Replaces a whole list of Filter Sequences with the list given in parameter',
        operationId: 'replaceAllFilterSequenceBackend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/filter_sequences/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getFilterSequenceBackendParams,
      query: ServicesModel.getFilterSequenceBackendQuery,
      response: { 200: 'FilterSequence', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['FilterSequence'],
        summary: 'Return one Filter Sequence',
        description:
          "Returns one Filter Sequence configuration by it's index in the specified Backend.",
        operationId: 'getFilterSequenceBackend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/filter_sequences/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceFilterSequenceBackendParams,
      query: ServicesModel.replaceFilterSequenceBackendQuery,
      body: 'FilterSequence',
      response: {
        200: 'FilterSequence',
        202: 'FilterSequence',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['FilterSequence'],
        summary: 'Replace a Filter Sequence',
        description:
          "Replaces a Filter Sequence configuration by it's index in the specified Backend.",
        operationId: 'replaceFilterSequenceBackend',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/filter_sequences/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createFilterSequenceBackendParams,
      query: ServicesModel.createFilterSequenceBackendQuery,
      body: 'FilterSequence',
      response: {
        201: 'FilterSequence',
        202: 'FilterSequence',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['FilterSequence'],
        summary: 'Add a new Filter Sequence',
        description: 'Adds a new Filter Sequence in the specified Backend.',
        operationId: 'createFilterSequenceBackend',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/filter_sequences/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteFilterSequenceBackendParams,
      query: ServicesModel.deleteFilterSequenceBackendQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['FilterSequence'],
        summary: 'Delete a Filter Sequence',
        description:
          "Deletes a Filter Sequence configuration by it's index from the specified Backend.",
        operationId: 'deleteFilterSequenceBackend',
      },
    },
  )
  .get('/services/haproxy/configuration/backends/:parent_name/filters', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getAllFilterBackendParams,
    query: ServicesModel.getAllFilterBackendQuery,
    response: { 200: 'Filters', default: 'Error' },
    detail: {
      tags: ['Filter'],
      summary: 'Return an array of all Filters',
      description: 'Returns all Filters that are configured in specified Backend.',
      operationId: 'getAllFilterBackend',
    },
  })
  .put(
    '/services/haproxy/configuration/backends/:parent_name/filters',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllFilterBackendParams,
      query: ServicesModel.replaceAllFilterBackendQuery,
      body: 'Filters',
      response: { 200: 'Filters', 202: 'Filters', 400: 'Error', default: 'Error' },
      detail: {
        tags: ['Filter'],
        summary: 'Replace a Filter list',
        description:
          'Replaces a whole list of Filters with the list given in parameter for the specified Backend.',
        operationId: 'replaceAllFilterBackend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/filters/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getFilterBackendParams,
      query: ServicesModel.getFilterBackendQuery,
      response: { 200: 'Filter', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['Filter'],
        summary: 'Return one Filter',
        description: 'Returns one Filter configuration by its index in the specified Backend.',
        operationId: 'getFilterBackend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/filters/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceFilterBackendParams,
      query: ServicesModel.replaceFilterBackendQuery,
      body: 'Filter',
      response: { 200: 'Filter', 202: 'Filter', 400: 'Error', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['Filter'],
        summary: 'Replace a Filter',
        description: 'Replaces a Filter configuration by its index in the specified Backend.',
        operationId: 'replaceFilterBackend',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/filters/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createFilterBackendParams,
      query: ServicesModel.createFilterBackendQuery,
      body: 'Filter',
      response: { 201: 'Filter', 202: 'Filter', 400: 'Error', 409: 'Error', default: 'Error' },
      detail: {
        tags: ['Filter'],
        summary: 'Add a new Filter',
        description: 'Adds a new Filter of the specified type in the specified Backend.',
        operationId: 'createFilterBackend',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/filters/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteFilterBackendParams,
      query: ServicesModel.deleteFilterBackendQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['Filter'],
        summary: 'Delete a Filter',
        description: 'Deletes a Filter configuration by its index from the specified Backend.',
        operationId: 'deleteFilterBackend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/http_after_response_rules',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllHTTPAfterResponseRuleBackendParams,
      query: ServicesModel.getAllHTTPAfterResponseRuleBackendQuery,
      response: { 200: 'HttpAfterResponseRules', default: 'Error' },
      detail: {
        tags: ['HTTPAfterResponseRule'],
        summary: 'Return an array of all HTTP After Response Rules',
        description:
          'Returns all HTTP After Response Rules that are configured in specified Backend.',
        operationId: 'getAllHTTPAfterResponseRuleBackend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_after_response_rules',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllHTTPAfterResponseRuleBackendParams,
      query: ServicesModel.replaceAllHTTPAfterResponseRuleBackendQuery,
      body: 'HttpAfterResponseRules',
      response: {
        200: 'HttpAfterResponseRules',
        202: 'HttpAfterResponseRules',
        400: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HTTPAfterResponseRule'],
        summary: 'Replace an HTTP After Response Rule list',
        description:
          'Replaces a whole list of HTTP After Response Rules with the list given in parameter for the specified Backend.',
        operationId: 'replaceAllHTTPAfterResponseRuleBackend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/http_after_response_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getHTTPAfterResponseRuleBackendParams,
      query: ServicesModel.getHTTPAfterResponseRuleBackendQuery,
      response: { 200: 'HttpAfterResponseRule', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['HTTPAfterResponseRule'],
        summary: 'Return one HTTP After Response Rule',
        description:
          'Returns one HTTP After Response Rule configuration by its index in the specified Backend.',
        operationId: 'getHTTPAfterResponseRuleBackend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_after_response_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceHTTPAfterResponseRuleBackendParams,
      query: ServicesModel.replaceHTTPAfterResponseRuleBackendQuery,
      body: 'HttpAfterResponseRule',
      response: {
        200: 'HttpAfterResponseRule',
        202: 'HttpAfterResponseRule',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HTTPAfterResponseRule'],
        summary: 'Replace a HTTP After Response Rule',
        description:
          'Replaces a HTTP After Response Rule configuration by its index in the specified Backend.',
        operationId: 'replaceHTTPAfterResponseRuleBackend',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/http_after_response_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createHTTPAfterResponseRuleBackendParams,
      query: ServicesModel.createHTTPAfterResponseRuleBackendQuery,
      body: 'HttpAfterResponseRule',
      response: {
        201: 'HttpAfterResponseRule',
        202: 'HttpAfterResponseRule',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HTTPAfterResponseRule'],
        summary: 'Add a new HTTP After Response Rule',
        description:
          'Adds a new HTTP After Response Rule of the specified type in the specified Backend.',
        operationId: 'createHTTPAfterResponseRuleBackend',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/http_after_response_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteHTTPAfterResponseRuleBackendParams,
      query: ServicesModel.deleteHTTPAfterResponseRuleBackendQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['HTTPAfterResponseRule'],
        summary: 'Delete a HTTP After Response Rule',
        description:
          'Deletes a HTTP After Response Rule configuration by its index from the specified Backend.',
        operationId: 'deleteHTTPAfterResponseRuleBackend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/http_checks',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllHTTPCheckBackendParams,
      query: ServicesModel.getAllHTTPCheckBackendQuery,
      response: { 200: 'HttpChecks', default: 'Error' },
      detail: {
        tags: ['HTTPCheck'],
        summary: 'Return an array of all HTTP Checks',
        description: 'Returns all HTTP Checks that are configured in specified Backend.',
        operationId: 'getAllHTTPCheckBackend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_checks',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllHTTPCheckBackendParams,
      query: ServicesModel.replaceAllHTTPCheckBackendQuery,
      body: 'HttpChecks',
      response: { 200: 'HttpChecks', 202: 'HttpChecks', 400: 'Error', default: 'Error' },
      detail: {
        tags: ['HTTPCheck'],
        summary: 'Replace an HTTP Check list',
        description:
          'Replaces a whole list of HTTP Checks with the list given in parameter for the specified Backend.',
        operationId: 'replaceAllHTTPCheckBackend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/http_checks/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getHTTPCheckBackendParams,
      query: ServicesModel.getHTTPCheckBackendQuery,
      response: { 200: 'HttpCheck', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['HTTPCheck'],
        summary: 'Return one HTTP Check',
        description: 'Returns one HTTP Check configuration by its index in the specified Backend.',
        operationId: 'getHTTPCheckBackend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_checks/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceHTTPCheckBackendParams,
      query: ServicesModel.replaceHTTPCheckBackendQuery,
      body: 'HttpCheck',
      response: {
        200: 'HttpCheck',
        202: 'HttpCheck',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HTTPCheck'],
        summary: 'Replace a HTTP Check',
        description: 'Replaces a HTTP Check configuration by its index in the specified Backend.',
        operationId: 'replaceHTTPCheckBackend',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/http_checks/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createHTTPCheckBackendParams,
      query: ServicesModel.createHTTPCheckBackendQuery,
      body: 'HttpCheck',
      response: {
        201: 'HttpCheck',
        202: 'HttpCheck',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HTTPCheck'],
        summary: 'Add a new HTTP Check',
        description: 'Adds a new HTTP Check of the specified type in the specified Backend.',
        operationId: 'createHTTPCheckBackend',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/http_checks/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteHTTPCheckBackendParams,
      query: ServicesModel.deleteHTTPCheckBackendQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['HTTPCheck'],
        summary: 'Delete a HTTP Check',
        description: 'Deletes a HTTP Check configuration by its index from the specified Backend.',
        operationId: 'deleteHTTPCheckBackend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/http_error_rules',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllHTTPErrorRuleBackendParams,
      query: ServicesModel.getAllHTTPErrorRuleBackendQuery,
      response: { 200: 'HttpErrorRules', default: 'Error' },
      detail: {
        tags: ['HTTPErrorRule'],
        summary: 'Return an array of all HTTP Error Rules',
        description: 'Returns all HTTP Error Rules that are configured in specified Backend.',
        operationId: 'getAllHTTPErrorRuleBackend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_error_rules',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllHTTPErrorRuleBackendParams,
      query: ServicesModel.replaceAllHTTPErrorRuleBackendQuery,
      body: 'HttpErrorRules',
      response: { 200: 'HttpErrorRules', 202: 'HttpErrorRules', 400: 'Error', default: 'Error' },
      detail: {
        tags: ['HTTPErrorRule'],
        summary: 'Replace an HTTP Error Rule list',
        description:
          'Replaces a whole list of HTTP Error Rules with the list given in parameter for the specified Backend.',
        operationId: 'replaceAllHTTPErrorRuleBackend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/http_error_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getHTTPErrorRuleBackendParams,
      query: ServicesModel.getHTTPErrorRuleBackendQuery,
      response: { 200: 'HttpErrorRule', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['HTTPErrorRule'],
        summary: 'Return one HTTP Error Rule',
        description:
          'Returns one HTTP Error Rule configuration by its index in the specified Backend.',
        operationId: 'getHTTPErrorRuleBackend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_error_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceHTTPErrorRuleBackendParams,
      query: ServicesModel.replaceHTTPErrorRuleBackendQuery,
      body: 'HttpErrorRule',
      response: {
        200: 'HttpErrorRule',
        202: 'HttpErrorRule',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HTTPErrorRule'],
        summary: 'Replace a HTTP Error Rule',
        description:
          'Replaces a HTTP Error Rule configuration by its index in the specified Backend.',
        operationId: 'replaceHTTPErrorRuleBackend',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/http_error_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createHTTPErrorRuleBackendParams,
      query: ServicesModel.createHTTPErrorRuleBackendQuery,
      body: 'HttpErrorRule',
      response: {
        201: 'HttpErrorRule',
        202: 'HttpErrorRule',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HTTPErrorRule'],
        summary: 'Add a new HTTP Error Rule',
        description: 'Adds a new HTTP Error Rule of the specified type in the specified Backend.',
        operationId: 'createHTTPErrorRuleBackend',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/http_error_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteHTTPErrorRuleBackendParams,
      query: ServicesModel.deleteHTTPErrorRuleBackendQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['HTTPErrorRule'],
        summary: 'Delete a HTTP Error Rule',
        description:
          'Deletes a HTTP Error Rule configuration by its index from the specified Backend.',
        operationId: 'deleteHTTPErrorRuleBackend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/http_request_rules',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllHTTPRequestRuleBackendParams,
      query: ServicesModel.getAllHTTPRequestRuleBackendQuery,
      response: { 200: 'HttpRequestRules', default: 'Error' },
      detail: {
        tags: ['HTTPRequestRule'],
        summary: 'Return an array of all HTTP Request Rules',
        description: 'Returns all HTTP Request Rules that are configured in specified Backend.',
        operationId: 'getAllHTTPRequestRuleBackend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_request_rules',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllHTTPRequestRuleBackendParams,
      query: ServicesModel.replaceAllHTTPRequestRuleBackendQuery,
      body: 'HttpRequestRules',
      response: {
        200: 'HttpRequestRules',
        202: 'HttpRequestRules',
        400: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HTTPRequestRule'],
        summary: 'Replace an HTTP Request Rule list',
        description:
          'Replaces a whole list of HTTP Request Rules with the list given in parameter for the specified Backend.',
        operationId: 'replaceAllHTTPRequestRuleBackend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/http_request_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getHTTPRequestRuleBackendParams,
      query: ServicesModel.getHTTPRequestRuleBackendQuery,
      response: { 200: 'HttpRequestRule', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['HTTPRequestRule'],
        summary: 'Return one HTTP Request Rule',
        description:
          'Returns one HTTP Request Rule configuration by its index in the specified Backend.',
        operationId: 'getHTTPRequestRuleBackend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_request_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceHTTPRequestRuleBackendParams,
      query: ServicesModel.replaceHTTPRequestRuleBackendQuery,
      body: 'HttpRequestRule',
      response: {
        200: 'HttpRequestRule',
        202: 'HttpRequestRule',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HTTPRequestRule'],
        summary: 'Replace a HTTP Request Rule',
        description:
          'Replaces a HTTP Request Rule configuration by its index in the specified Backend.',
        operationId: 'replaceHTTPRequestRuleBackend',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/http_request_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createHTTPRequestRuleBackendParams,
      query: ServicesModel.createHTTPRequestRuleBackendQuery,
      body: 'HttpRequestRule',
      response: {
        201: 'HttpRequestRule',
        202: 'HttpRequestRule',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HTTPRequestRule'],
        summary: 'Add a new HTTP Request Rule',
        description: 'Adds a new HTTP Request Rule of the specified type in the specified Backend.',
        operationId: 'createHTTPRequestRuleBackend',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/http_request_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteHTTPRequestRuleBackendParams,
      query: ServicesModel.deleteHTTPRequestRuleBackendQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['HTTPRequestRule'],
        summary: 'Delete a HTTP Request Rule',
        description:
          'Deletes a HTTP Request Rule configuration by its index from the specified Backend.',
        operationId: 'deleteHTTPRequestRuleBackend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/http_response_rules',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllHTTPResponseRuleBackendParams,
      query: ServicesModel.getAllHTTPResponseRuleBackendQuery,
      response: { 200: 'HttpResponseRules', default: 'Error' },
      detail: {
        tags: ['HTTPResponseRule'],
        summary: 'Return an array of all HTTP Response Rules',
        description: 'Returns all HTTP Response Rules that are configured in specified Backend.',
        operationId: 'getAllHTTPResponseRuleBackend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_response_rules',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllHTTPResponseRuleBackendParams,
      query: ServicesModel.replaceAllHTTPResponseRuleBackendQuery,
      body: 'HttpResponseRules',
      response: {
        200: 'HttpResponseRules',
        202: 'HttpResponseRules',
        400: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HTTPResponseRule'],
        summary: 'Replace an HTTP Response Rule list',
        description:
          'Replaces a whole list of HTTP Response Rules with the list given in parameter for the specified Backend.',
        operationId: 'replaceAllHTTPResponseRuleBackend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/http_response_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getHTTPResponseRuleBackendParams,
      query: ServicesModel.getHTTPResponseRuleBackendQuery,
      response: { 200: 'HttpResponseRule', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['HTTPResponseRule'],
        summary: 'Return one HTTP Response Rule',
        description:
          'Returns one HTTP Response Rule configuration by its index in the specified Backend.',
        operationId: 'getHTTPResponseRuleBackend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_response_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceHTTPResponseRuleBackendParams,
      query: ServicesModel.replaceHTTPResponseRuleBackendQuery,
      body: 'HttpResponseRule',
      response: {
        200: 'HttpResponseRule',
        202: 'HttpResponseRule',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HTTPResponseRule'],
        summary: 'Replace a HTTP Response Rule',
        description:
          'Replaces a HTTP Response Rule configuration by its index in the specified Backend.',
        operationId: 'replaceHTTPResponseRuleBackend',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/http_response_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createHTTPResponseRuleBackendParams,
      query: ServicesModel.createHTTPResponseRuleBackendQuery,
      body: 'HttpResponseRule',
      response: {
        201: 'HttpResponseRule',
        202: 'HttpResponseRule',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HTTPResponseRule'],
        summary: 'Add a new HTTP Response Rule',
        description:
          'Adds a new HTTP Response Rule of the specified type in the specified Backend.',
        operationId: 'createHTTPResponseRuleBackend',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/http_response_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteHTTPResponseRuleBackendParams,
      query: ServicesModel.deleteHTTPResponseRuleBackendQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['HTTPResponseRule'],
        summary: 'Delete a HTTP Response Rule',
        description:
          'Deletes a HTTP Response Rule configuration by its index from the specified Backend.',
        operationId: 'deleteHTTPResponseRuleBackend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/log_targets',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllLogTargetBackendParams,
      query: ServicesModel.getAllLogTargetBackendQuery,
      response: { 200: 'LogTargets', default: 'Error' },
      detail: {
        tags: ['LogTarget'],
        summary: 'Return an array of all Log Targets',
        description: 'Returns all Log Targets that are configured in specified Backend.',
        operationId: 'getAllLogTargetBackend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/log_targets',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllLogTargetBackendParams,
      query: ServicesModel.replaceAllLogTargetBackendQuery,
      body: 'LogTargets',
      response: { 200: 'LogTargets', 202: 'LogTargets', 400: 'Error', default: 'Error' },
      detail: {
        tags: ['LogTarget'],
        summary: 'Replace a Log Target list',
        description:
          'Replaces a whole list of Log Targets with the list given in parameter for the specified Backend.',
        operationId: 'replaceAllLogTargetBackend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/log_targets/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getLogTargetBackendParams,
      query: ServicesModel.getLogTargetBackendQuery,
      response: { 200: 'LogTarget', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['LogTarget'],
        summary: 'Return one Log Target',
        description: 'Returns one Log Target configuration by its index in the specified Backend.',
        operationId: 'getLogTargetBackend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/log_targets/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceLogTargetBackendParams,
      query: ServicesModel.replaceLogTargetBackendQuery,
      body: 'LogTarget',
      response: {
        200: 'LogTarget',
        202: 'LogTarget',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['LogTarget'],
        summary: 'Replace a Log Target',
        description: 'Replaces a Log Target configuration by its index in the specified Backend.',
        operationId: 'replaceLogTargetBackend',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/log_targets/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createLogTargetBackendParams,
      query: ServicesModel.createLogTargetBackendQuery,
      body: 'LogTarget',
      response: {
        201: 'LogTarget',
        202: 'LogTarget',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['LogTarget'],
        summary: 'Add a new Log Target',
        description: 'Adds a new Log Target of the specified type in the specified Backend.',
        operationId: 'createLogTargetBackend',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/log_targets/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteLogTargetBackendParams,
      query: ServicesModel.deleteLogTargetBackendQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['LogTarget'],
        summary: 'Delete a Log Target',
        description: 'Deletes a Log Target configuration by its index from the specified Backend.',
        operationId: 'deleteLogTargetBackend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/server_switching_rules',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getServerSwitchingRulesParams,
      query: ServicesModel.getServerSwitchingRulesQuery,
      response: { 200: 'ServerSwitchingRules', default: 'Error' },
      detail: {
        tags: ['ServerSwitchingRule'],
        summary: 'Return an array of all Server Switching Rules',
        description: 'Returns all Server Switching Rules that are configured in specified backend.',
        operationId: 'getServerSwitchingRules',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/server_switching_rules',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceServerSwitchingRulesParams,
      query: ServicesModel.replaceServerSwitchingRulesQuery,
      body: 'ServerSwitchingRules',
      response: {
        200: 'ServerSwitchingRules',
        202: 'ServerSwitchingRules',
        400: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['ServerSwitchingRule'],
        summary: 'Replace a Server Switching Rule list',
        description:
          'Replaces a whole list of Server Switching Rules with the list given in parameter for the specified backend.',
        operationId: 'replaceServerSwitchingRules',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/server_switching_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getServerSwitchingRuleParams,
      query: ServicesModel.getServerSwitchingRuleQuery,
      response: { 200: 'ServerSwitchingRule', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['ServerSwitchingRule'],
        summary: 'Return one Server Switching Rule',
        description:
          'Returns one Server Switching Rule configuration by its index in the specified backend.',
        operationId: 'getServerSwitchingRule',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/server_switching_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceServerSwitchingRuleParams,
      query: ServicesModel.replaceServerSwitchingRuleQuery,
      body: 'ServerSwitchingRule',
      response: {
        200: 'ServerSwitchingRule',
        202: 'ServerSwitchingRule',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['ServerSwitchingRule'],
        summary: 'Replace a Server Switching Rule',
        description:
          'Replaces a Server Switching Rule configuration by its index in the specified backend.',
        operationId: 'replaceServerSwitchingRule',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/server_switching_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createServerSwitchingRuleParams,
      query: ServicesModel.createServerSwitchingRuleQuery,
      body: 'ServerSwitchingRule',
      response: {
        201: 'ServerSwitchingRule',
        202: 'ServerSwitchingRule',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['ServerSwitchingRule'],
        summary: 'Add a new Server Switching Rule',
        description: 'Adds a new Server Switching Rule in the specified backend.',
        operationId: 'createServerSwitchingRule',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/server_switching_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteServerSwitchingRuleParams,
      query: ServicesModel.deleteServerSwitchingRuleQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['ServerSwitchingRule'],
        summary: 'Delete a Server Switching Rule',
        description:
          'Deletes a Server Switching Rule configuration by its index from the specified backend.',
        operationId: 'deleteServerSwitchingRule',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/server_templates',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getServerTemplatesParams,
      query: ServicesModel.getServerTemplatesQuery,
      response: { 200: 'ServerTemplates', default: 'Error' },
      detail: {
        tags: ['ServerTemplate'],
        summary: 'Return an array of server templates',
        description: 'Returns all server templates that are configured in specified backend.',
        operationId: 'getServerTemplates',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/server_templates',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createServerTemplateParams,
      query: ServicesModel.createServerTemplateQuery,
      body: 'ServerTemplate',
      response: {
        201: 'ServerTemplate',
        202: 'ServerTemplate',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['ServerTemplate'],
        summary: 'Add a new server template',
        description: 'Adds a new server template in the specified backend.',
        operationId: 'createServerTemplate',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/server_templates/:prefix',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getServerTemplateParams,
      query: ServicesModel.getServerTemplateQuery,
      response: { 200: 'ServerTemplate', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['ServerTemplate'],
        summary: 'Return one server template',
        description:
          'Returns one server template configuration by its prefix in the specified backend.',
        operationId: 'getServerTemplate',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/server_templates/:prefix',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceServerTemplateParams,
      query: ServicesModel.replaceServerTemplateQuery,
      body: 'ServerTemplate',
      response: {
        200: 'ServerTemplate',
        202: 'ServerTemplate',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['ServerTemplate'],
        summary: 'Replace a server template',
        description:
          'Replaces a server template configuration by its prefix in the specified backend.',
        operationId: 'replaceServerTemplate',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/server_templates/:prefix',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteServerTemplateParams,
      query: ServicesModel.deleteServerTemplateQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['ServerTemplate'],
        summary: 'Delete a server template',
        description:
          'Deletes a server template configuration by its prefix from the specified backend.',
        operationId: 'deleteServerTemplate',
      },
    },
  )
  .get('/services/haproxy/configuration/backends/:parent_name/servers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getAllServerBackendParams,
    query: ServicesModel.getAllServerBackendQuery,
    response: { 200: 'Servers', default: 'Error' },
    detail: {
      tags: ['Server'],
      summary: 'Return an array of servers',
      description: 'Returns all servers that are configured in specified Backend.',
      operationId: 'getAllServerBackend',
    },
  })
  .post(
    '/services/haproxy/configuration/backends/:parent_name/servers',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createServerBackendParams,
      query: ServicesModel.createServerBackendQuery,
      body: 'Server',
      response: { 201: 'Server', 202: 'Server', 400: 'Error', 409: 'Error', default: 'Error' },
      detail: {
        tags: ['Server'],
        summary: 'Add a new server',
        description: 'Adds a new server in the specified Backend.',
        operationId: 'createServerBackend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/servers/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getServerBackendParams,
      query: ServicesModel.getServerBackendQuery,
      response: { 200: 'Server', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['Server'],
        summary: 'Return one server',
        description: 'Returns one server configuration by its name in the specified Backend.',
        operationId: 'getServerBackend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/servers/:name',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceServerBackendParams,
      query: ServicesModel.replaceServerBackendQuery,
      body: 'Server',
      response: { 200: 'Server', 202: 'Server', 400: 'Error', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['Server'],
        summary: 'Replace a server',
        description: 'Replaces a server configuration by its name in the specified Backend.',
        operationId: 'replaceServerBackend',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/servers/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteServerBackendParams,
      query: ServicesModel.deleteServerBackendQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['Server'],
        summary: 'Delete a server',
        description: 'Deletes a server configuration by its name from the specified Backend.',
        operationId: 'deleteServerBackend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/stick_rules',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getStickRulesParams,
      query: ServicesModel.getStickRulesQuery,
      response: { 200: 'StickRules', default: 'Error' },
      detail: {
        tags: ['StickRule'],
        summary: 'Return an array of all Stick Rules',
        description: 'Returns all Stick Rules that are configured in specified backend.',
        operationId: 'getStickRules',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/stick_rules',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceStickRulesParams,
      query: ServicesModel.replaceStickRulesQuery,
      body: 'StickRules',
      response: { 200: 'StickRules', 202: 'StickRules', 400: 'Error', default: 'Error' },
      detail: {
        tags: ['StickRule'],
        summary: 'Replace a Stick Rule list',
        description:
          'Replaces a whole list of Stick Rules with the list given in parameter for the specified backend.',
        operationId: 'replaceStickRules',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/stick_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getStickRuleParams,
      query: ServicesModel.getStickRuleQuery,
      response: { 200: 'StickRule', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['StickRule'],
        summary: 'Return one Stick Rule',
        description: 'Returns one Stick Rule configuration by its index in the specified backend.',
        operationId: 'getStickRule',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/stick_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceStickRuleParams,
      query: ServicesModel.replaceStickRuleQuery,
      body: 'StickRule',
      response: {
        200: 'StickRule',
        202: 'StickRule',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['StickRule'],
        summary: 'Replace a Stick Rule',
        description: 'Replaces a Stick Rule configuration by its index in the specified backend.',
        operationId: 'replaceStickRule',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/stick_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createStickRuleParams,
      query: ServicesModel.createStickRuleQuery,
      body: 'StickRule',
      response: {
        201: 'StickRule',
        202: 'StickRule',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['StickRule'],
        summary: 'Add a new Stick Rule',
        description: 'Adds a new Stick Rule in the specified backend.',
        operationId: 'createStickRule',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/stick_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteStickRuleParams,
      query: ServicesModel.deleteStickRuleQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['StickRule'],
        summary: 'Delete a Stick Rule',
        description: 'Deletes a Stick Rule configuration by its index from the specified backend.',
        operationId: 'deleteStickRule',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/tcp_checks',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllTCPCheckBackendParams,
      query: ServicesModel.getAllTCPCheckBackendQuery,
      response: { 200: 'TcpChecks', default: 'Error' },
      detail: {
        tags: ['TCPCheck'],
        summary: 'Return an array of all TCP Checks',
        description: 'Returns all TCP Checks that are configured in specified Backend.',
        operationId: 'getAllTCPCheckBackend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/tcp_checks',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllTCPCheckBackendParams,
      query: ServicesModel.replaceAllTCPCheckBackendQuery,
      body: 'TcpChecks',
      response: { 200: 'TcpChecks', 202: 'TcpChecks', 400: 'Error', default: 'Error' },
      detail: {
        tags: ['TCPCheck'],
        summary: 'Replace a TCP Check list',
        description:
          'Replaces a whole list of TCP Checks with the list given in parameter for the specified Backend.',
        operationId: 'replaceAllTCPCheckBackend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/tcp_checks/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getTCPCheckBackendParams,
      query: ServicesModel.getTCPCheckBackendQuery,
      response: { 200: 'TcpCheck', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['TCPCheck'],
        summary: 'Return one TCP Check',
        description: 'Returns one TCP Check configuration by its index in the specified Backend.',
        operationId: 'getTCPCheckBackend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/tcp_checks/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceTCPCheckBackendParams,
      query: ServicesModel.replaceTCPCheckBackendQuery,
      body: 'TcpCheck',
      response: { 200: 'TcpCheck', 202: 'TcpCheck', 400: 'Error', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['TCPCheck'],
        summary: 'Replace a TCP Check',
        description: 'Replaces a TCP Check configuration by its index in the specified Backend.',
        operationId: 'replaceTCPCheckBackend',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/tcp_checks/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createTCPCheckBackendParams,
      query: ServicesModel.createTCPCheckBackendQuery,
      body: 'TcpCheck',
      response: { 201: 'TcpCheck', 202: 'TcpCheck', 400: 'Error', 409: 'Error', default: 'Error' },
      detail: {
        tags: ['TCPCheck'],
        summary: 'Add a new TCP Check',
        description: 'Adds a new TCP Check of the specified type in the specified Backend.',
        operationId: 'createTCPCheckBackend',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/tcp_checks/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteTCPCheckBackendParams,
      query: ServicesModel.deleteTCPCheckBackendQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['TCPCheck'],
        summary: 'Delete a TCP Check',
        description: 'Deletes a TCP Check configuration by its index from the specified Backend.',
        operationId: 'deleteTCPCheckBackend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/tcp_request_rules',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllTCPRequestRuleBackendParams,
      query: ServicesModel.getAllTCPRequestRuleBackendQuery,
      response: { 200: 'TcpRequestRules', default: 'Error' },
      detail: {
        tags: ['TCPRequestRule'],
        summary: 'Return an array of all TCP Request Rules',
        description: 'Returns all TCP Request Rules that are configured in specified Backend.',
        operationId: 'getAllTCPRequestRuleBackend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/tcp_request_rules',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllTCPRequestRuleBackendParams,
      query: ServicesModel.replaceAllTCPRequestRuleBackendQuery,
      body: 'TcpRequestRules',
      response: { 200: 'TcpRequestRules', 202: 'TcpRequestRules', 400: 'Error', default: 'Error' },
      detail: {
        tags: ['TCPRequestRule'],
        summary: 'Replace a TCP Request Rule list',
        description:
          'Replaces a whole list of TCP Request Rules with the list given in parameter for the specified Backend.',
        operationId: 'replaceAllTCPRequestRuleBackend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/tcp_request_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getTCPRequestRuleBackendParams,
      query: ServicesModel.getTCPRequestRuleBackendQuery,
      response: { 200: 'TcpRequestRule', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['TCPRequestRule'],
        summary: 'Return one TCP Request Rule',
        description:
          'Returns one TCP Request Rule configuration by its index in the specified Backend.',
        operationId: 'getTCPRequestRuleBackend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/tcp_request_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceTCPRequestRuleBackendParams,
      query: ServicesModel.replaceTCPRequestRuleBackendQuery,
      body: 'TcpRequestRule',
      response: {
        200: 'TcpRequestRule',
        202: 'TcpRequestRule',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['TCPRequestRule'],
        summary: 'Replace a TCP Request Rule',
        description:
          'Replaces a TCP Request Rule configuration by its index in the specified Backend.',
        operationId: 'replaceTCPRequestRuleBackend',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/tcp_request_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createTCPRequestRuleBackendParams,
      query: ServicesModel.createTCPRequestRuleBackendQuery,
      body: 'TcpRequestRule',
      response: {
        201: 'TcpRequestRule',
        202: 'TcpRequestRule',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['TCPRequestRule'],
        summary: 'Add a new TCP Request Rule',
        description: 'Adds a new TCP Request Rule of the specified type in the specified Backend.',
        operationId: 'createTCPRequestRuleBackend',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/tcp_request_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteTCPRequestRuleBackendParams,
      query: ServicesModel.deleteTCPRequestRuleBackendQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['TCPRequestRule'],
        summary: 'Delete a TCP Request Rule',
        description:
          'Deletes a TCP Request Rule configuration by its index from the specified Backend.',
        operationId: 'deleteTCPRequestRuleBackend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/tcp_response_rules',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllTCPResponseRuleBackendParams,
      query: ServicesModel.getAllTCPResponseRuleBackendQuery,
      response: { 200: 'TcpResponseRules', default: 'Error' },
      detail: {
        tags: ['TCPResponseRule'],
        summary: 'Return an array of all TCP Response Rules',
        description: 'Returns all TCP Response Rules that are configured in specified Backend.',
        operationId: 'getAllTCPResponseRuleBackend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/tcp_response_rules',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllTCPResponseRuleBackendParams,
      query: ServicesModel.replaceAllTCPResponseRuleBackendQuery,
      body: 'TcpResponseRules',
      response: {
        200: 'TcpResponseRules',
        202: 'TcpResponseRules',
        400: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['TCPResponseRule'],
        summary: 'Replace a TCP Response Rule list',
        description:
          'Replaces a whole list of TCP Response Rules with the list given in parameter for the specified Backend.',
        operationId: 'replaceAllTCPResponseRuleBackend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/tcp_response_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getTCPResponseRuleBackendParams,
      query: ServicesModel.getTCPResponseRuleBackendQuery,
      response: { 200: 'TcpResponseRule', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['TCPResponseRule'],
        summary: 'Return one TCP Response Rule',
        description:
          'Returns one TCP Response Rule configuration by its index in the specified Backend.',
        operationId: 'getTCPResponseRuleBackend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/tcp_response_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceTCPResponseRuleBackendParams,
      query: ServicesModel.replaceTCPResponseRuleBackendQuery,
      body: 'TcpResponseRule',
      response: {
        200: 'TcpResponseRule',
        202: 'TcpResponseRule',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['TCPResponseRule'],
        summary: 'Replace a TCP Response Rule',
        description:
          'Replaces a TCP Response Rule configuration by its index in the specified Backend.',
        operationId: 'replaceTCPResponseRuleBackend',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/tcp_response_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createTCPResponseRuleBackendParams,
      query: ServicesModel.createTCPResponseRuleBackendQuery,
      body: 'TcpResponseRule',
      response: {
        201: 'TcpResponseRule',
        202: 'TcpResponseRule',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['TCPResponseRule'],
        summary: 'Add a new TCP Response Rule',
        description: 'Adds a new TCP Response Rule of the specified type in the specified Backend.',
        operationId: 'createTCPResponseRuleBackend',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/tcp_response_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteTCPResponseRuleBackendParams,
      query: ServicesModel.deleteTCPResponseRuleBackendQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['TCPResponseRule'],
        summary: 'Delete a TCP Response Rule',
        description:
          'Deletes a TCP Response Rule configuration by its index from the specified Backend.',
        operationId: 'deleteTCPResponseRuleBackend',
      },
    },
  )
  .get('/services/haproxy/configuration/caches', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.getCachesQuery,
    response: { 200: 'Caches', default: 'Error' },
    detail: {
      tags: ['Cache'],
      summary: 'Return an array of caches',
      description: 'Returns an array of all configured caches.',
      operationId: 'getCaches',
    },
  })
  .post('/services/haproxy/configuration/caches', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.createCacheQuery,
    body: 'Cache',
    response: { 201: 'Cache', 202: 'Cache', 400: 'Error', 409: 'Error', default: 'Error' },
    detail: {
      tags: ['Cache'],
      summary: 'Add a cache',
      description: 'Adds a new cache section to the configuration file.',
      operationId: 'createCache',
    },
  })
  .get('/services/haproxy/configuration/caches/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getCacheParams,
    query: ServicesModel.getCacheQuery,
    response: { 200: 'Cache', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Cache'],
      summary: 'Return a cache',
      description: 'Returns one cache section configuration by its name.',
      operationId: 'getCache',
    },
  })
  .put('/services/haproxy/configuration/caches/:name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.replaceCacheParams,
    query: ServicesModel.replaceCacheQuery,
    body: 'Cache',
    response: { 200: 'Cache', 202: 'Cache', 400: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Cache'],
      summary: 'Replace a cache',
      description: 'Replaces a cache configuration by its name.',
      operationId: 'replaceCache',
    },
  })
  .delete('/services/haproxy/configuration/caches/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deleteCacheParams,
    query: ServicesModel.deleteCacheQuery,
    response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Cache'],
      summary: 'Delete a cache',
      description: 'Deletes a cache from the configuration by its name.',
      operationId: 'deleteCache',
    },
  })
  .get('/services/haproxy/configuration/crt_stores', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.getCrtStoresQuery,
    response: { 200: 'CrtStores', default: 'Error' },
    detail: {
      tags: ['CrtStore'],
      summary: 'Return an array of crt stores',
      description: 'Returns all crt stores that are configured.',
      operationId: 'getCrtStores',
    },
  })
  .post('/services/haproxy/configuration/crt_stores', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.createCrtStoreQuery,
    body: 'CrtStore',
    response: { 201: 'CrtStore', 202: 'CrtStore', 400: 'Error', 409: 'Error', default: 'Error' },
    detail: {
      tags: ['CrtStore'],
      summary: 'Add a new crt store',
      description: 'Adds a new crt store to the configuration.',
      operationId: 'createCrtStore',
    },
  })
  .get(
    '/services/haproxy/configuration/crt_stores/:crt_store/crt_loads',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getCrtLoadsParams,
      query: ServicesModel.getCrtLoadsQuery,
      response: { 200: 'CrtLoads', default: 'Error' },
      detail: {
        tags: ['CrtLoad'],
        summary: 'Return an array of crt loads',
        description: 'Returns all crt loads that are configured in the specified crt store.',
        operationId: 'getCrtLoads',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/crt_stores/:crt_store/crt_loads',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createCrtLoadParams,
      query: ServicesModel.createCrtLoadQuery,
      body: 'CrtLoad',
      response: { 201: 'CrtLoad', 202: 'CrtLoad', 400: 'Error', 409: 'Error', default: 'Error' },
      detail: {
        tags: ['CrtLoad'],
        summary: 'Add a crt load',
        description: 'Adds a new crt load to the specified crt store.',
        operationId: 'createCrtLoad',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/crt_stores/:crt_store/crt_loads/:certificate',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getCrtLoadParams,
      query: ServicesModel.getCrtLoadQuery,
      response: { 200: 'CrtLoad', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['CrtLoad'],
        summary: 'Return one crt load',
        description:
          'Returns one crt load configuration by its certificate filename in the specified crt store.',
        operationId: 'getCrtLoad',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/crt_stores/:crt_store/crt_loads/:certificate',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceCrtLoadParams,
      query: ServicesModel.replaceCrtLoadQuery,
      body: 'CrtLoad',
      response: { 200: 'CrtLoad', 202: 'CrtLoad', 400: 'Error', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['CrtLoad'],
        summary: 'Replace a crt load',
        description:
          'Replaces a crt load configuration by its certificate filename in the specified crt store.',
        operationId: 'replaceCrtLoad',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/crt_stores/:crt_store/crt_loads/:certificate',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteCrtLoadParams,
      query: ServicesModel.deleteCrtLoadQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['CrtLoad'],
        summary: 'Delete a crt load',
        description:
          'Deletes a crt load configuration by its certificate filename from the specified crt store.',
        operationId: 'deleteCrtLoad',
      },
    },
  )
  .get('/services/haproxy/configuration/crt_stores/:crt_store', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getCrtStoreParams,
    query: ServicesModel.getCrtStoreQuery,
    response: { 200: 'CrtStore', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['CrtStore'],
      summary: 'Return one crt store',
      description: 'Returns one crt store configuration by its name.',
      operationId: 'getCrtStore',
    },
  })
  .put('/services/haproxy/configuration/crt_stores/:crt_store', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.editCrtStoreParams,
    query: ServicesModel.editCrtStoreQuery,
    body: 'CrtStore',
    response: { 200: 'CrtStore', 202: 'CrtStore', 400: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['CrtStore'],
      summary: 'Replace a crt store',
      description: 'Replaces a crt store configuration by its name.',
      operationId: 'editCrtStore',
    },
  })
  .delete('/services/haproxy/configuration/crt_stores/:crt_store', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deleteCrtStoreParams,
    query: ServicesModel.deleteCrtStoreQuery,
    response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['CrtStore'],
      summary: 'Delete a crt store',
      description: 'Deletes a crt store configuration by its name.',
      operationId: 'deleteCrtStore',
    },
  })
  .get('/services/haproxy/configuration/defaults', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.getDefaultsSectionsQuery,
    response: { 200: 'DefaultsSections', default: 'Error' },
    detail: {
      tags: ['Defaults'],
      summary: 'Return an array of defaults sections',
      description: 'Returns an array of all configured defaults sections.',
      operationId: 'getDefaultsSections',
    },
  })
  .put('/services/haproxy/configuration/defaults', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.createDefaultsSectionQuery,
    body: 'Defaults',
    response: { 201: 'Defaults', 202: 'Defaults', 400: 'Error', 409: 'Error', default: 'Error' },
    detail: {
      tags: ['Defaults'],
      summary: 'Add a defaults section',
      description: 'Adds a new defaults section to the configuration file.',
      operationId: 'createDefaultsSection',
    },
  })
  .post('/services/haproxy/configuration/defaults', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.addDefaultsSectionQuery,
    body: 'Defaults',
    response: { 201: 'Defaults', 202: 'Defaults', 400: 'Error', 409: 'Error', default: 'Error' },
    detail: {
      tags: ['Defaults'],
      summary: 'Add a defaults section',
      description: 'Adds a new defaults section to the configuration file.',
      operationId: 'addDefaultsSection',
    },
  })
  .get('/services/haproxy/configuration/defaults/:parent_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getDefaultsSectionParams,
    query: ServicesModel.getDefaultsSectionQuery,
    response: { 200: 'Defaults', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Defaults'],
      summary: 'Return a defaults section',
      description: 'Returns one defaults section configuration by its name.',
      operationId: 'getDefaultsSection',
    },
  })
  .put('/services/haproxy/configuration/defaults/:parent_name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.replaceDefaultsSectionParams,
    query: ServicesModel.replaceDefaultsSectionQuery,
    body: 'Defaults',
    response: { 200: 'Defaults', 202: 'Defaults', 400: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Defaults'],
      summary: 'Replace a defaults section',
      description: 'Replaces a defaults section configuration by its name.',
      operationId: 'replaceDefaultsSection',
    },
  })
  .delete('/services/haproxy/configuration/defaults/:parent_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deleteDefaultsSectionParams,
    query: ServicesModel.deleteDefaultsSectionQuery,
    response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Defaults'],
      summary: 'Delete a defaults section',
      description: 'Deletes a defaults section from the configuration by its name.',
      operationId: 'deleteDefaultsSection',
    },
  })
  .get('/services/haproxy/configuration/defaults/:parent_name/acls', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getAllAclDefaultsParams,
    query: ServicesModel.getAllAclDefaultsQuery,
    response: { 200: 'Acls', default: 'Error' },
    detail: {
      tags: ['ACL'],
      summary: 'Return an array of all ACL lines',
      description: 'Returns all ACL lines that are configured in specified Defaults.',
      operationId: 'getAllAclDefaults',
    },
  })
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/acls',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllAclDefaultsParams,
      query: ServicesModel.replaceAllAclDefaultsQuery,
      body: 'Acls',
      response: { 200: 'Acls', 202: 'Acls', 400: 'Error', default: 'Error' },
      detail: {
        tags: ['ACL'],
        summary: 'Replace an ACL list',
        description:
          'Replaces a whole list of ACLs with the list given in parameter for the specified Defaults.',
        operationId: 'replaceAllAclDefaults',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/acls/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAclDefaultsParams,
      query: ServicesModel.getAclDefaultsQuery,
      response: { 200: 'Acl', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['ACL'],
        summary: 'Return one ACL line',
        description: 'Returns one ACL line configuration by its index in the specified Defaults.',
        operationId: 'getAclDefaults',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/acls/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAclDefaultsParams,
      query: ServicesModel.replaceAclDefaultsQuery,
      body: 'Acl',
      response: { 200: 'Acl', 202: 'Acl', 400: 'Error', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['ACL'],
        summary: 'Replace a ACL line',
        description: 'Replaces a ACL line configuration by its index in the specified Defaults.',
        operationId: 'replaceAclDefaults',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/acls/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createAclDefaultsParams,
      query: ServicesModel.createAclDefaultsQuery,
      body: 'Acl',
      response: { 201: 'Acl', 202: 'Acl', 400: 'Error', 409: 'Error', default: 'Error' },
      detail: {
        tags: ['ACL'],
        summary: 'Add a new ACL line',
        description: 'Adds a new ACL line of the specified type in the specified Defaults.',
        operationId: 'createAclDefaults',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/acls/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteAclDefaultsParams,
      query: ServicesModel.deleteAclDefaultsQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['ACL'],
        summary: 'Delete a ACL line',
        description: 'Deletes a ACL line configuration by its index from the specified Defaults.',
        operationId: 'deleteAclDefaults',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/filter_configs',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllFilterConfigDefaultsParams,
      query: ServicesModel.getAllFilterConfigDefaultsQuery,
      response: { 200: 'FilterConfigs', default: 'Error' },
      detail: {
        tags: ['FilterConfig'],
        summary: 'Return an array of all Filter Configs',
        description: 'Returns all Filter Configs that are configured in specified Defaults.',
        operationId: 'getAllFilterConfigDefaults',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/filter_configs',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllFilterConfigDefaultsParams,
      query: ServicesModel.replaceAllFilterConfigDefaultsQuery,
      body: 'FilterConfigs',
      response: { 200: 'FilterConfigs', 202: 'FilterConfigs', 400: 'Error', default: 'Error' },
      detail: {
        tags: ['FilterConfig'],
        summary: 'Replace a Filter Config list',
        description: 'Replaces a whole list of Filter Configs with the list given in parameter',
        operationId: 'replaceAllFilterConfigDefaults',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/filter_configs/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getFilterConfigDefaultsParams,
      query: ServicesModel.getFilterConfigDefaultsQuery,
      response: { 200: 'FilterConfig', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['FilterConfig'],
        summary: 'Return one Filter Config',
        description:
          "Returns one Filter Config configuration by it's index in the specified Defaults.",
        operationId: 'getFilterConfigDefaults',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/filter_configs/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceFilterConfigDefaultsParams,
      query: ServicesModel.replaceFilterConfigDefaultsQuery,
      body: 'FilterConfig',
      response: {
        200: 'FilterConfig',
        202: 'FilterConfig',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['FilterConfig'],
        summary: 'Replace a Filter Config',
        description:
          "Replaces a Filter Config configuration by it's index in the specified Defaults.",
        operationId: 'replaceFilterConfigDefaults',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/filter_configs/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createFilterConfigDefaultsParams,
      query: ServicesModel.createFilterConfigDefaultsQuery,
      body: 'FilterConfig',
      response: {
        201: 'FilterConfig',
        202: 'FilterConfig',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['FilterConfig'],
        summary: 'Add a new Filter Config',
        description: 'Adds a new Filter Config of the specified class in the specified Defaults.',
        operationId: 'createFilterConfigDefaults',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/filter_configs/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteFilterConfigDefaultsParams,
      query: ServicesModel.deleteFilterConfigDefaultsQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['FilterConfig'],
        summary: 'Delete a Filter Config',
        description:
          "Deletes a Filter Config configuration by it's index from the specified Defaults.",
        operationId: 'deleteFilterConfigDefaults',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/filter_rules',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllFilterRuleDefaultsParams,
      query: ServicesModel.getAllFilterRuleDefaultsQuery,
      response: { 200: 'FilterRules', default: 'Error' },
      detail: {
        tags: ['FilterRule'],
        summary: 'Return an array of all Filter Rules',
        description: 'Returns all Filter Rules that are configured in specified Defaults.',
        operationId: 'getAllFilterRuleDefaults',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/filter_rules',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllFilterRuleDefaultsParams,
      query: ServicesModel.replaceAllFilterRuleDefaultsQuery,
      body: 'FilterRules',
      response: { 200: 'FilterRules', 202: 'FilterRules', 400: 'Error', default: 'Error' },
      detail: {
        tags: ['FilterRule'],
        summary: 'Replace a Filter Rule list',
        description: 'Replaces a whole list of Filter Rules with the list given in parameter',
        operationId: 'replaceAllFilterRuleDefaults',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/filter_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getFilterRuleDefaultsParams,
      query: ServicesModel.getFilterRuleDefaultsQuery,
      response: { 200: 'FilterRule', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['FilterRule'],
        summary: 'Return one Filter Rule',
        description:
          "Returns one Filter Rule configuration by it's index in the specified Defaults.",
        operationId: 'getFilterRuleDefaults',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/filter_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceFilterRuleDefaultsParams,
      query: ServicesModel.replaceFilterRuleDefaultsQuery,
      body: 'FilterRule',
      response: {
        200: 'FilterRule',
        202: 'FilterRule',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['FilterRule'],
        summary: 'Replace a Filter Rule',
        description:
          "Replaces a Filter Rule configuration by it's index in the specified Defaults.",
        operationId: 'replaceFilterRuleDefaults',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/filter_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createFilterRuleDefaultsParams,
      query: ServicesModel.createFilterRuleDefaultsQuery,
      body: 'FilterRule',
      response: {
        201: 'FilterRule',
        202: 'FilterRule',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['FilterRule'],
        summary: 'Add a new Filter Rule',
        description: 'Adds a new Filter Rule in the specified Defaults.',
        operationId: 'createFilterRuleDefaults',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/filter_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteFilterRuleDefaultsParams,
      query: ServicesModel.deleteFilterRuleDefaultsQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['FilterRule'],
        summary: 'Delete a Filter Rule',
        description:
          "Deletes a Filter Rule configuration by it's index from the specified Defaults.",
        operationId: 'deleteFilterRuleDefaults',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/filter_sequences',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllFilterSequenceDefaultsParams,
      query: ServicesModel.getAllFilterSequenceDefaultsQuery,
      response: { 200: 'FilterSequences', default: 'Error' },
      detail: {
        tags: ['FilterSequence'],
        summary: 'Return an array of all Filter Sequences',
        description: 'Returns all Filter Sequences that are configured in specified Defaults.',
        operationId: 'getAllFilterSequenceDefaults',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/filter_sequences',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllFilterSequenceDefaultsParams,
      query: ServicesModel.replaceAllFilterSequenceDefaultsQuery,
      body: 'FilterSequences',
      response: { 200: 'FilterSequences', 202: 'FilterSequences', 400: 'Error', default: 'Error' },
      detail: {
        tags: ['FilterSequence'],
        summary: 'Replace a Filter Sequence list',
        description: 'Replaces a whole list of Filter Sequences with the list given in parameter',
        operationId: 'replaceAllFilterSequenceDefaults',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/filter_sequences/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getFilterSequenceDefaultsParams,
      query: ServicesModel.getFilterSequenceDefaultsQuery,
      response: { 200: 'FilterSequence', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['FilterSequence'],
        summary: 'Return one Filter Sequence',
        description:
          "Returns one Filter Sequence configuration by it's index in the specified Defaults.",
        operationId: 'getFilterSequenceDefaults',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/filter_sequences/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceFilterSequenceDefaultsParams,
      query: ServicesModel.replaceFilterSequenceDefaultsQuery,
      body: 'FilterSequence',
      response: {
        200: 'FilterSequence',
        202: 'FilterSequence',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['FilterSequence'],
        summary: 'Replace a Filter Sequence',
        description:
          "Replaces a Filter Sequence configuration by it's index in the specified Defaults.",
        operationId: 'replaceFilterSequenceDefaults',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/filter_sequences/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createFilterSequenceDefaultsParams,
      query: ServicesModel.createFilterSequenceDefaultsQuery,
      body: 'FilterSequence',
      response: {
        201: 'FilterSequence',
        202: 'FilterSequence',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['FilterSequence'],
        summary: 'Add a new Filter Sequence',
        description: 'Adds a new Filter Sequence in the specified Defaults.',
        operationId: 'createFilterSequenceDefaults',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/filter_sequences/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteFilterSequenceDefaultsParams,
      query: ServicesModel.deleteFilterSequenceDefaultsQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['FilterSequence'],
        summary: 'Delete a Filter Sequence',
        description:
          "Deletes a Filter Sequence configuration by it's index from the specified Defaults.",
        operationId: 'deleteFilterSequenceDefaults',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/http_after_response_rules',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllHTTPAfterResponseRuleDefaultsParams,
      query: ServicesModel.getAllHTTPAfterResponseRuleDefaultsQuery,
      response: { 200: 'HttpAfterResponseRules', default: 'Error' },
      detail: {
        tags: ['HTTPAfterResponseRule'],
        summary: 'Return an array of all HTTP After Response Rules',
        description:
          'Returns all HTTP After Response Rules that are configured in specified Defaults.',
        operationId: 'getAllHTTPAfterResponseRuleDefaults',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_after_response_rules',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllHTTPAfterResponseRuleDefaultsParams,
      query: ServicesModel.replaceAllHTTPAfterResponseRuleDefaultsQuery,
      body: 'HttpAfterResponseRules',
      response: {
        200: 'HttpAfterResponseRules',
        202: 'HttpAfterResponseRules',
        400: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HTTPAfterResponseRule'],
        summary: 'Replace an HTTP After Response Rule list',
        description:
          'Replaces a whole list of HTTP After Response Rules with the list given in parameter for the specified Defaults.',
        operationId: 'replaceAllHTTPAfterResponseRuleDefaults',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/http_after_response_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getHTTPAfterResponseRuleDefaultsParams,
      query: ServicesModel.getHTTPAfterResponseRuleDefaultsQuery,
      response: { 200: 'HttpAfterResponseRule', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['HTTPAfterResponseRule'],
        summary: 'Return one HTTP After Response Rule',
        description:
          'Returns one HTTP After Response Rule configuration by its index in the specified Defaults.',
        operationId: 'getHTTPAfterResponseRuleDefaults',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_after_response_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceHTTPAfterResponseRuleDefaultsParams,
      query: ServicesModel.replaceHTTPAfterResponseRuleDefaultsQuery,
      body: 'HttpAfterResponseRule',
      response: {
        200: 'HttpAfterResponseRule',
        202: 'HttpAfterResponseRule',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HTTPAfterResponseRule'],
        summary: 'Replace a HTTP After Response Rule',
        description:
          'Replaces a HTTP After Response Rule configuration by its index in the specified Defaults.',
        operationId: 'replaceHTTPAfterResponseRuleDefaults',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/http_after_response_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createHTTPAfterResponseRuleDefaultsParams,
      query: ServicesModel.createHTTPAfterResponseRuleDefaultsQuery,
      body: 'HttpAfterResponseRule',
      response: {
        201: 'HttpAfterResponseRule',
        202: 'HttpAfterResponseRule',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HTTPAfterResponseRule'],
        summary: 'Add a new HTTP After Response Rule',
        description:
          'Adds a new HTTP After Response Rule of the specified type in the specified Defaults.',
        operationId: 'createHTTPAfterResponseRuleDefaults',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/http_after_response_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteHTTPAfterResponseRuleDefaultsParams,
      query: ServicesModel.deleteHTTPAfterResponseRuleDefaultsQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['HTTPAfterResponseRule'],
        summary: 'Delete a HTTP After Response Rule',
        description:
          'Deletes a HTTP After Response Rule configuration by its index from the specified Defaults.',
        operationId: 'deleteHTTPAfterResponseRuleDefaults',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/http_checks',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllHTTPCheckDefaultsParams,
      query: ServicesModel.getAllHTTPCheckDefaultsQuery,
      response: { 200: 'HttpChecks', default: 'Error' },
      detail: {
        tags: ['HTTPCheck'],
        summary: 'Return an array of all HTTP Checks',
        description: 'Returns all HTTP Checks that are configured in specified Defaults.',
        operationId: 'getAllHTTPCheckDefaults',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_checks',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllHTTPCheckDefaultsParams,
      query: ServicesModel.replaceAllHTTPCheckDefaultsQuery,
      body: 'HttpChecks',
      response: { 200: 'HttpChecks', 202: 'HttpChecks', 400: 'Error', default: 'Error' },
      detail: {
        tags: ['HTTPCheck'],
        summary: 'Replace an HTTP Check list',
        description:
          'Replaces a whole list of HTTP Checks with the list given in parameter for the specified Defaults.',
        operationId: 'replaceAllHTTPCheckDefaults',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/http_checks/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getHTTPCheckDefaultsParams,
      query: ServicesModel.getHTTPCheckDefaultsQuery,
      response: { 200: 'HttpCheck', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['HTTPCheck'],
        summary: 'Return one HTTP Check',
        description: 'Returns one HTTP Check configuration by its index in the specified Defaults.',
        operationId: 'getHTTPCheckDefaults',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_checks/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceHTTPCheckDefaultsParams,
      query: ServicesModel.replaceHTTPCheckDefaultsQuery,
      body: 'HttpCheck',
      response: {
        200: 'HttpCheck',
        202: 'HttpCheck',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HTTPCheck'],
        summary: 'Replace a HTTP Check',
        description: 'Replaces a HTTP Check configuration by its index in the specified Defaults.',
        operationId: 'replaceHTTPCheckDefaults',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/http_checks/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createHTTPCheckDefaultsParams,
      query: ServicesModel.createHTTPCheckDefaultsQuery,
      body: 'HttpCheck',
      response: {
        201: 'HttpCheck',
        202: 'HttpCheck',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HTTPCheck'],
        summary: 'Add a new HTTP Check',
        description: 'Adds a new HTTP Check of the specified type in the specified Defaults.',
        operationId: 'createHTTPCheckDefaults',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/http_checks/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteHTTPCheckDefaultsParams,
      query: ServicesModel.deleteHTTPCheckDefaultsQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['HTTPCheck'],
        summary: 'Delete a HTTP Check',
        description: 'Deletes a HTTP Check configuration by its index from the specified Defaults.',
        operationId: 'deleteHTTPCheckDefaults',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/http_error_rules',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllHTTPErrorRuleDefaultsParams,
      query: ServicesModel.getAllHTTPErrorRuleDefaultsQuery,
      response: { 200: 'HttpErrorRules', default: 'Error' },
      detail: {
        tags: ['HTTPErrorRule'],
        summary: 'Return an array of all HTTP Error Rules',
        description: 'Returns all HTTP Error Rules that are configured in specified Defaults.',
        operationId: 'getAllHTTPErrorRuleDefaults',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_error_rules',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllHTTPErrorRuleDefaultsParams,
      query: ServicesModel.replaceAllHTTPErrorRuleDefaultsQuery,
      body: 'HttpErrorRules',
      response: { 200: 'HttpErrorRules', 202: 'HttpErrorRules', 400: 'Error', default: 'Error' },
      detail: {
        tags: ['HTTPErrorRule'],
        summary: 'Replace an HTTP Error Rule list',
        description:
          'Replaces a whole list of HTTP Error Rules with the list given in parameter for the specified Defaults.',
        operationId: 'replaceAllHTTPErrorRuleDefaults',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/http_error_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getHTTPErrorRuleDefaultsParams,
      query: ServicesModel.getHTTPErrorRuleDefaultsQuery,
      response: { 200: 'HttpErrorRule', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['HTTPErrorRule'],
        summary: 'Return one HTTP Error Rule',
        description:
          'Returns one HTTP Error Rule configuration by its index in the specified Defaults.',
        operationId: 'getHTTPErrorRuleDefaults',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_error_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceHTTPErrorRuleDefaultsParams,
      query: ServicesModel.replaceHTTPErrorRuleDefaultsQuery,
      body: 'HttpErrorRule',
      response: {
        200: 'HttpErrorRule',
        202: 'HttpErrorRule',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HTTPErrorRule'],
        summary: 'Replace a HTTP Error Rule',
        description:
          'Replaces a HTTP Error Rule configuration by its index in the specified Defaults.',
        operationId: 'replaceHTTPErrorRuleDefaults',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/http_error_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createHTTPErrorRuleDefaultsParams,
      query: ServicesModel.createHTTPErrorRuleDefaultsQuery,
      body: 'HttpErrorRule',
      response: {
        201: 'HttpErrorRule',
        202: 'HttpErrorRule',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HTTPErrorRule'],
        summary: 'Add a new HTTP Error Rule',
        description: 'Adds a new HTTP Error Rule of the specified type in the specified Defaults.',
        operationId: 'createHTTPErrorRuleDefaults',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/http_error_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteHTTPErrorRuleDefaultsParams,
      query: ServicesModel.deleteHTTPErrorRuleDefaultsQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['HTTPErrorRule'],
        summary: 'Delete a HTTP Error Rule',
        description:
          'Deletes a HTTP Error Rule configuration by its index from the specified Defaults.',
        operationId: 'deleteHTTPErrorRuleDefaults',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/http_request_rules',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllHTTPRequestRuleDefaultsParams,
      query: ServicesModel.getAllHTTPRequestRuleDefaultsQuery,
      response: { 200: 'HttpRequestRules', default: 'Error' },
      detail: {
        tags: ['HTTPRequestRule'],
        summary: 'Return an array of all HTTP Request Rules',
        description: 'Returns all HTTP Request Rules that are configured in specified Defaults.',
        operationId: 'getAllHTTPRequestRuleDefaults',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_request_rules',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllHTTPRequestRuleDefaultsParams,
      query: ServicesModel.replaceAllHTTPRequestRuleDefaultsQuery,
      body: 'HttpRequestRules',
      response: {
        200: 'HttpRequestRules',
        202: 'HttpRequestRules',
        400: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HTTPRequestRule'],
        summary: 'Replace an HTTP Request Rule list',
        description:
          'Replaces a whole list of HTTP Request Rules with the list given in parameter for the specified Defaults.',
        operationId: 'replaceAllHTTPRequestRuleDefaults',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/http_request_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getHTTPRequestRuleDefaultsParams,
      query: ServicesModel.getHTTPRequestRuleDefaultsQuery,
      response: { 200: 'HttpRequestRule', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['HTTPRequestRule'],
        summary: 'Return one HTTP Request Rule',
        description:
          'Returns one HTTP Request Rule configuration by its index in the specified Defaults.',
        operationId: 'getHTTPRequestRuleDefaults',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_request_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceHTTPRequestRuleDefaultsParams,
      query: ServicesModel.replaceHTTPRequestRuleDefaultsQuery,
      body: 'HttpRequestRule',
      response: {
        200: 'HttpRequestRule',
        202: 'HttpRequestRule',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HTTPRequestRule'],
        summary: 'Replace a HTTP Request Rule',
        description:
          'Replaces a HTTP Request Rule configuration by its index in the specified Defaults.',
        operationId: 'replaceHTTPRequestRuleDefaults',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/http_request_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createHTTPRequestRuleDefaultsParams,
      query: ServicesModel.createHTTPRequestRuleDefaultsQuery,
      body: 'HttpRequestRule',
      response: {
        201: 'HttpRequestRule',
        202: 'HttpRequestRule',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HTTPRequestRule'],
        summary: 'Add a new HTTP Request Rule',
        description:
          'Adds a new HTTP Request Rule of the specified type in the specified Defaults.',
        operationId: 'createHTTPRequestRuleDefaults',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/http_request_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteHTTPRequestRuleDefaultsParams,
      query: ServicesModel.deleteHTTPRequestRuleDefaultsQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['HTTPRequestRule'],
        summary: 'Delete a HTTP Request Rule',
        description:
          'Deletes a HTTP Request Rule configuration by its index from the specified Defaults.',
        operationId: 'deleteHTTPRequestRuleDefaults',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/http_response_rules',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllHTTPResponseRuleDefaultsParams,
      query: ServicesModel.getAllHTTPResponseRuleDefaultsQuery,
      response: { 200: 'HttpResponseRules', default: 'Error' },
      detail: {
        tags: ['HTTPResponseRule'],
        summary: 'Return an array of all HTTP Response Rules',
        description: 'Returns all HTTP Response Rules that are configured in specified Defaults.',
        operationId: 'getAllHTTPResponseRuleDefaults',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_response_rules',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllHTTPResponseRuleDefaultsParams,
      query: ServicesModel.replaceAllHTTPResponseRuleDefaultsQuery,
      body: 'HttpResponseRules',
      response: {
        200: 'HttpResponseRules',
        202: 'HttpResponseRules',
        400: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HTTPResponseRule'],
        summary: 'Replace an HTTP Response Rule list',
        description:
          'Replaces a whole list of HTTP Response Rules with the list given in parameter for the specified Defaults.',
        operationId: 'replaceAllHTTPResponseRuleDefaults',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/http_response_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getHTTPResponseRuleDefaultsParams,
      query: ServicesModel.getHTTPResponseRuleDefaultsQuery,
      response: { 200: 'HttpResponseRule', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['HTTPResponseRule'],
        summary: 'Return one HTTP Response Rule',
        description:
          'Returns one HTTP Response Rule configuration by its index in the specified Defaults.',
        operationId: 'getHTTPResponseRuleDefaults',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_response_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceHTTPResponseRuleDefaultsParams,
      query: ServicesModel.replaceHTTPResponseRuleDefaultsQuery,
      body: 'HttpResponseRule',
      response: {
        200: 'HttpResponseRule',
        202: 'HttpResponseRule',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HTTPResponseRule'],
        summary: 'Replace a HTTP Response Rule',
        description:
          'Replaces a HTTP Response Rule configuration by its index in the specified Defaults.',
        operationId: 'replaceHTTPResponseRuleDefaults',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/http_response_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createHTTPResponseRuleDefaultsParams,
      query: ServicesModel.createHTTPResponseRuleDefaultsQuery,
      body: 'HttpResponseRule',
      response: {
        201: 'HttpResponseRule',
        202: 'HttpResponseRule',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HTTPResponseRule'],
        summary: 'Add a new HTTP Response Rule',
        description:
          'Adds a new HTTP Response Rule of the specified type in the specified Defaults.',
        operationId: 'createHTTPResponseRuleDefaults',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/http_response_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteHTTPResponseRuleDefaultsParams,
      query: ServicesModel.deleteHTTPResponseRuleDefaultsQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['HTTPResponseRule'],
        summary: 'Delete a HTTP Response Rule',
        description:
          'Deletes a HTTP Response Rule configuration by its index from the specified Defaults.',
        operationId: 'deleteHTTPResponseRuleDefaults',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/log_targets',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllLogTargetDefaultsParams,
      query: ServicesModel.getAllLogTargetDefaultsQuery,
      response: { 200: 'LogTargets', default: 'Error' },
      detail: {
        tags: ['LogTarget'],
        summary: 'Return an array of all Log Targets',
        description: 'Returns all Log Targets that are configured in specified Defaults.',
        operationId: 'getAllLogTargetDefaults',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/log_targets',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllLogTargetDefaultsParams,
      query: ServicesModel.replaceAllLogTargetDefaultsQuery,
      body: 'LogTargets',
      response: { 200: 'LogTargets', 202: 'LogTargets', 400: 'Error', default: 'Error' },
      detail: {
        tags: ['LogTarget'],
        summary: 'Replace a Log Target list',
        description:
          'Replaces a whole list of Log Targets with the list given in parameter for the specified Defaults.',
        operationId: 'replaceAllLogTargetDefaults',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/log_targets/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getLogTargetDefaultsParams,
      query: ServicesModel.getLogTargetDefaultsQuery,
      response: { 200: 'LogTarget', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['LogTarget'],
        summary: 'Return one Log Target',
        description: 'Returns one Log Target configuration by its index in the specified Defaults.',
        operationId: 'getLogTargetDefaults',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/log_targets/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceLogTargetDefaultsParams,
      query: ServicesModel.replaceLogTargetDefaultsQuery,
      body: 'LogTarget',
      response: {
        200: 'LogTarget',
        202: 'LogTarget',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['LogTarget'],
        summary: 'Replace a Log Target',
        description: 'Replaces a Log Target configuration by its index in the specified Defaults.',
        operationId: 'replaceLogTargetDefaults',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/log_targets/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createLogTargetDefaultsParams,
      query: ServicesModel.createLogTargetDefaultsQuery,
      body: 'LogTarget',
      response: {
        201: 'LogTarget',
        202: 'LogTarget',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['LogTarget'],
        summary: 'Add a new Log Target',
        description: 'Adds a new Log Target of the specified type in the specified Defaults.',
        operationId: 'createLogTargetDefaults',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/log_targets/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteLogTargetDefaultsParams,
      query: ServicesModel.deleteLogTargetDefaultsQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['LogTarget'],
        summary: 'Delete a Log Target',
        description: 'Deletes a Log Target configuration by its index from the specified Defaults.',
        operationId: 'deleteLogTargetDefaults',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/quic_initial_rules',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllQUICInitialRuleDefaultsParams,
      query: ServicesModel.getAllQUICInitialRuleDefaultsQuery,
      response: { 200: 'QuicInitialRules', default: 'Error' },
      detail: {
        tags: ['QUICInitialRule'],
        summary: 'Return an array of all QUIC Initial Rules',
        description: 'Returns all QUIC Initial Rules that are configured in specified Defaults.',
        operationId: 'getAllQUICInitialRuleDefaults',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/quic_initial_rules',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllQUICInitialRuleDefaultsParams,
      query: ServicesModel.replaceAllQUICInitialRuleDefaultsQuery,
      body: 'QuicInitialRules',
      response: {
        200: 'QuicInitialRules',
        202: 'QuicInitialRules',
        400: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['QUICInitialRule'],
        summary: 'Replace a QUIC Initial Rule list',
        description:
          'Replaces a whole list of QUIC Initial Rules with the list given in parameter for the specified Defaults.',
        operationId: 'replaceAllQUICInitialRuleDefaults',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/quic_initial_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getQUICInitialRuleDefaultsParams,
      query: ServicesModel.getQUICInitialRuleDefaultsQuery,
      response: { 200: 'QuicInitialRule', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['QUICInitialRule'],
        summary: 'Return one QUIC Initial Rule',
        description:
          'Returns one QUIC Initial Rule configuration by its index in the specified Defaults.',
        operationId: 'getQUICInitialRuleDefaults',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/quic_initial_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceQUICInitialRuleDefaultsParams,
      query: ServicesModel.replaceQUICInitialRuleDefaultsQuery,
      body: 'QuicInitialRule',
      response: {
        200: 'QuicInitialRule',
        202: 'QuicInitialRule',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['QUICInitialRule'],
        summary: 'Replace a QUIC Initial Rule',
        description:
          'Replaces a QUIC Initial Rule configuration by its index in the specified Defaults.',
        operationId: 'replaceQUICInitialRuleDefaults',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/quic_initial_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createQUICInitialRuleDefaultsParams,
      query: ServicesModel.createQUICInitialRuleDefaultsQuery,
      body: 'QuicInitialRule',
      response: {
        201: 'QuicInitialRule',
        202: 'QuicInitialRule',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['QUICInitialRule'],
        summary: 'Add a new QUIC Initial Rule',
        description:
          'Adds a new QUIC Initial Rule of the specified type in the specified Defaults.',
        operationId: 'createQUICInitialRuleDefaults',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/quic_initial_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteQUICInitialRuleDefaultsParams,
      query: ServicesModel.deleteQUICInitialRuleDefaultsQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['QUICInitialRule'],
        summary: 'Delete a QUIC Initial Rule',
        description:
          'Deletes a QUIC Initial Rule configuration by its index from the specified Defaults.',
        operationId: 'deleteQUICInitialRuleDefaults',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_checks',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllTCPCheckDefaultsParams,
      query: ServicesModel.getAllTCPCheckDefaultsQuery,
      response: { 200: 'TcpChecks', default: 'Error' },
      detail: {
        tags: ['TCPCheck'],
        summary: 'Return an array of all TCP Checks',
        description: 'Returns all TCP Checks that are configured in specified Defaults.',
        operationId: 'getAllTCPCheckDefaults',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_checks',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllTCPCheckDefaultsParams,
      query: ServicesModel.replaceAllTCPCheckDefaultsQuery,
      body: 'TcpChecks',
      response: { 200: 'TcpChecks', 202: 'TcpChecks', 400: 'Error', default: 'Error' },
      detail: {
        tags: ['TCPCheck'],
        summary: 'Replace a TCP Check list',
        description:
          'Replaces a whole list of TCP Checks with the list given in parameter for the specified Defaults.',
        operationId: 'replaceAllTCPCheckDefaults',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_checks/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getTCPCheckDefaultsParams,
      query: ServicesModel.getTCPCheckDefaultsQuery,
      response: { 200: 'TcpCheck', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['TCPCheck'],
        summary: 'Return one TCP Check',
        description: 'Returns one TCP Check configuration by its index in the specified Defaults.',
        operationId: 'getTCPCheckDefaults',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_checks/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceTCPCheckDefaultsParams,
      query: ServicesModel.replaceTCPCheckDefaultsQuery,
      body: 'TcpCheck',
      response: { 200: 'TcpCheck', 202: 'TcpCheck', 400: 'Error', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['TCPCheck'],
        summary: 'Replace a TCP Check',
        description: 'Replaces a TCP Check configuration by its index in the specified Defaults.',
        operationId: 'replaceTCPCheckDefaults',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_checks/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createTCPCheckDefaultsParams,
      query: ServicesModel.createTCPCheckDefaultsQuery,
      body: 'TcpCheck',
      response: { 201: 'TcpCheck', 202: 'TcpCheck', 400: 'Error', 409: 'Error', default: 'Error' },
      detail: {
        tags: ['TCPCheck'],
        summary: 'Add a new TCP Check',
        description: 'Adds a new TCP Check of the specified type in the specified Defaults.',
        operationId: 'createTCPCheckDefaults',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_checks/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteTCPCheckDefaultsParams,
      query: ServicesModel.deleteTCPCheckDefaultsQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['TCPCheck'],
        summary: 'Delete a TCP Check',
        description: 'Deletes a TCP Check configuration by its index from the specified Defaults.',
        operationId: 'deleteTCPCheckDefaults',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_request_rules',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllTCPRequestRuleDefaultsParams,
      query: ServicesModel.getAllTCPRequestRuleDefaultsQuery,
      response: { 200: 'TcpRequestRules', default: 'Error' },
      detail: {
        tags: ['TCPRequestRule'],
        summary: 'Return an array of all TCP Request Rules',
        description: 'Returns all TCP Request Rules that are configured in specified Defaults.',
        operationId: 'getAllTCPRequestRuleDefaults',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_request_rules',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllTCPRequestRuleDefaultsParams,
      query: ServicesModel.replaceAllTCPRequestRuleDefaultsQuery,
      body: 'TcpRequestRules',
      response: { 200: 'TcpRequestRules', 202: 'TcpRequestRules', 400: 'Error', default: 'Error' },
      detail: {
        tags: ['TCPRequestRule'],
        summary: 'Replace a TCP Request Rule list',
        description:
          'Replaces a whole list of TCP Request Rules with the list given in parameter for the specified Defaults.',
        operationId: 'replaceAllTCPRequestRuleDefaults',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_request_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getTCPRequestRuleDefaultsParams,
      query: ServicesModel.getTCPRequestRuleDefaultsQuery,
      response: { 200: 'TcpRequestRule', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['TCPRequestRule'],
        summary: 'Return one TCP Request Rule',
        description:
          'Returns one TCP Request Rule configuration by its index in the specified Defaults.',
        operationId: 'getTCPRequestRuleDefaults',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_request_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceTCPRequestRuleDefaultsParams,
      query: ServicesModel.replaceTCPRequestRuleDefaultsQuery,
      body: 'TcpRequestRule',
      response: {
        200: 'TcpRequestRule',
        202: 'TcpRequestRule',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['TCPRequestRule'],
        summary: 'Replace a TCP Request Rule',
        description:
          'Replaces a TCP Request Rule configuration by its index in the specified Defaults.',
        operationId: 'replaceTCPRequestRuleDefaults',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_request_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createTCPRequestRuleDefaultsParams,
      query: ServicesModel.createTCPRequestRuleDefaultsQuery,
      body: 'TcpRequestRule',
      response: {
        201: 'TcpRequestRule',
        202: 'TcpRequestRule',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['TCPRequestRule'],
        summary: 'Add a new TCP Request Rule',
        description: 'Adds a new TCP Request Rule of the specified type in the specified Defaults.',
        operationId: 'createTCPRequestRuleDefaults',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_request_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteTCPRequestRuleDefaultsParams,
      query: ServicesModel.deleteTCPRequestRuleDefaultsQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['TCPRequestRule'],
        summary: 'Delete a TCP Request Rule',
        description:
          'Deletes a TCP Request Rule configuration by its index from the specified Defaults.',
        operationId: 'deleteTCPRequestRuleDefaults',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_response_rules',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllTCPResponseRuleDefaultsParams,
      query: ServicesModel.getAllTCPResponseRuleDefaultsQuery,
      response: { 200: 'TcpResponseRules', default: 'Error' },
      detail: {
        tags: ['TCPResponseRule'],
        summary: 'Return an array of all TCP Response Rules',
        description: 'Returns all TCP Response Rules that are configured in specified Defaults.',
        operationId: 'getAllTCPResponseRuleDefaults',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_response_rules',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllTCPResponseRuleDefaultsParams,
      query: ServicesModel.replaceAllTCPResponseRuleDefaultsQuery,
      body: 'TcpResponseRules',
      response: {
        200: 'TcpResponseRules',
        202: 'TcpResponseRules',
        400: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['TCPResponseRule'],
        summary: 'Replace a TCP Response Rule list',
        description:
          'Replaces a whole list of TCP Response Rules with the list given in parameter for the specified Defaults.',
        operationId: 'replaceAllTCPResponseRuleDefaults',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_response_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getTCPResponseRuleDefaultsParams,
      query: ServicesModel.getTCPResponseRuleDefaultsQuery,
      response: { 200: 'TcpResponseRule', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['TCPResponseRule'],
        summary: 'Return one TCP Response Rule',
        description:
          'Returns one TCP Response Rule configuration by its index in the specified Defaults.',
        operationId: 'getTCPResponseRuleDefaults',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_response_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceTCPResponseRuleDefaultsParams,
      query: ServicesModel.replaceTCPResponseRuleDefaultsQuery,
      body: 'TcpResponseRule',
      response: {
        200: 'TcpResponseRule',
        202: 'TcpResponseRule',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['TCPResponseRule'],
        summary: 'Replace a TCP Response Rule',
        description:
          'Replaces a TCP Response Rule configuration by its index in the specified Defaults.',
        operationId: 'replaceTCPResponseRuleDefaults',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_response_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createTCPResponseRuleDefaultsParams,
      query: ServicesModel.createTCPResponseRuleDefaultsQuery,
      body: 'TcpResponseRule',
      response: {
        201: 'TcpResponseRule',
        202: 'TcpResponseRule',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['TCPResponseRule'],
        summary: 'Add a new TCP Response Rule',
        description:
          'Adds a new TCP Response Rule of the specified type in the specified Defaults.',
        operationId: 'createTCPResponseRuleDefaults',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_response_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteTCPResponseRuleDefaultsParams,
      query: ServicesModel.deleteTCPResponseRuleDefaultsQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['TCPResponseRule'],
        summary: 'Delete a TCP Response Rule',
        description:
          'Deletes a TCP Response Rule configuration by its index from the specified Defaults.',
        operationId: 'deleteTCPResponseRuleDefaults',
      },
    },
  )
  .get('/services/haproxy/configuration/fcgi_apps', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.getFCGIAppsQuery,
    response: { 200: 'FcgiApps', default: 'Error' },
    detail: {
      tags: ['FCGIApp'],
      summary: 'Return an array of FCGI apps',
      description: 'Returns an array of all configured FCGI applications.',
      operationId: 'getFCGIApps',
    },
  })
  .post('/services/haproxy/configuration/fcgi_apps', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.createFCGIAppQuery,
    body: 'FcgiApp',
    response: { 201: 'FcgiApp', 202: 'FcgiApp', 400: 'Error', 409: 'Error', default: 'Error' },
    detail: {
      tags: ['FCGIApp'],
      summary: 'Add an FCGI app',
      description: 'Adds a new FCGI application to the configuration file.',
      operationId: 'createFCGIApp',
    },
  })
  .get('/services/haproxy/configuration/fcgi_apps/:parent_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getFCGIAppParams,
    query: ServicesModel.getFCGIAppQuery,
    response: { 200: 'FcgiApp', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['FCGIApp'],
      summary: 'Return a FCGI app',
      description: 'Returns one FCGI application configuration by its name.',
      operationId: 'getFCGIApp',
    },
  })
  .put('/services/haproxy/configuration/fcgi_apps/:parent_name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.replaceFCGIAppParams,
    query: ServicesModel.replaceFCGIAppQuery,
    body: 'FcgiApp',
    response: { 200: 'FcgiApp', 202: 'FcgiApp', 400: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['FCGIApp'],
      summary: 'Replace a FCGI app',
      description: 'Replaces a FCGI application configuration by its name.',
      operationId: 'replaceFCGIApp',
    },
  })
  .delete('/services/haproxy/configuration/fcgi_apps/:parent_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deleteFCGIAppParams,
    query: ServicesModel.deleteFCGIAppQuery,
    response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['FCGIApp'],
      summary: 'Delete an FCGI app',
      description: 'Deletes a FCGI application from the configuration by its name.',
      operationId: 'deleteFCGIApp',
    },
  })
  .get('/services/haproxy/configuration/fcgi_apps/:parent_name/acls', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getAllAclFCGIAppParams,
    query: ServicesModel.getAllAclFCGIAppQuery,
    response: { 200: 'Acls', default: 'Error' },
    detail: {
      tags: ['ACL'],
      summary: 'Return an array of all ACL lines',
      description: 'Returns all ACL lines that are configured in specified FCGIApp.',
      operationId: 'getAllAclFCGIApp',
    },
  })
  .put(
    '/services/haproxy/configuration/fcgi_apps/:parent_name/acls',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllAclFCGIAppParams,
      query: ServicesModel.replaceAllAclFCGIAppQuery,
      body: 'Acls',
      response: { 200: 'Acls', 202: 'Acls', 400: 'Error', default: 'Error' },
      detail: {
        tags: ['ACL'],
        summary: 'Replace an ACL list',
        description:
          'Replaces a whole list of ACLs with the list given in parameter for the specified FCGIApp.',
        operationId: 'replaceAllAclFCGIApp',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/fcgi_apps/:parent_name/acls/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAclFCGIAppParams,
      query: ServicesModel.getAclFCGIAppQuery,
      response: { 200: 'Acl', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['ACL'],
        summary: 'Return one ACL line',
        description: 'Returns one ACL line configuration by its index in the specified FCGIApp.',
        operationId: 'getAclFCGIApp',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/fcgi_apps/:parent_name/acls/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAclFCGIAppParams,
      query: ServicesModel.replaceAclFCGIAppQuery,
      body: 'Acl',
      response: { 200: 'Acl', 202: 'Acl', 400: 'Error', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['ACL'],
        summary: 'Replace a ACL line',
        description: 'Replaces a ACL line configuration by its index in the specified FCGIApp.',
        operationId: 'replaceAclFCGIApp',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/fcgi_apps/:parent_name/acls/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createAclFCGIAppParams,
      query: ServicesModel.createAclFCGIAppQuery,
      body: 'Acl',
      response: { 201: 'Acl', 202: 'Acl', 400: 'Error', 409: 'Error', default: 'Error' },
      detail: {
        tags: ['ACL'],
        summary: 'Add a new ACL line',
        description: 'Adds a new ACL line of the specified type in the specified FCGIApp.',
        operationId: 'createAclFCGIApp',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/fcgi_apps/:parent_name/acls/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteAclFCGIAppParams,
      query: ServicesModel.deleteAclFCGIAppQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['ACL'],
        summary: 'Delete a ACL line',
        description: 'Deletes a ACL line configuration by its index from the specified FCGIApp.',
        operationId: 'deleteAclFCGIApp',
      },
    },
  )
  .get('/services/haproxy/configuration/frontends', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.getFrontendsQuery,
    response: { 200: 'Frontends', default: 'Error' },
    detail: {
      tags: ['Frontend'],
      summary: 'Return an array of frontends',
      description: 'Returns an array of all configured frontends.',
      operationId: 'getFrontends',
    },
  })
  .post('/services/haproxy/configuration/frontends', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.createFrontendQuery,
    body: 'Frontend',
    response: { 201: 'Frontend', 202: 'Frontend', 400: 'Error', 409: 'Error', default: 'Error' },
    detail: {
      tags: ['Frontend'],
      summary: 'Add a frontend',
      description: 'Adds a new frontend to the configuration file.',
      operationId: 'createFrontend',
    },
  })
  .get('/services/haproxy/configuration/frontends/:parent_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getFrontendParams,
    query: ServicesModel.getFrontendQuery,
    response: { 200: 'Frontend', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Frontend'],
      summary: 'Return a frontend',
      description: 'Returns one frontend configuration by its name.',
      operationId: 'getFrontend',
    },
  })
  .put('/services/haproxy/configuration/frontends/:parent_name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.replaceFrontendParams,
    query: ServicesModel.replaceFrontendQuery,
    body: 'Frontend',
    response: { 200: 'Frontend', 202: 'Frontend', 400: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Frontend'],
      summary: 'Replace a frontend',
      description: 'Replaces a frontend configuration by its name.',
      operationId: 'replaceFrontend',
    },
  })
  .delete('/services/haproxy/configuration/frontends/:parent_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deleteFrontendParams,
    query: ServicesModel.deleteFrontendQuery,
    response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Frontend'],
      summary: 'Delete a frontend',
      description: 'Deletes a frontend from the configuration by its name.',
      operationId: 'deleteFrontend',
    },
  })
  .get('/services/haproxy/configuration/frontends/:parent_name/acls', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getAllAclFrontendParams,
    query: ServicesModel.getAllAclFrontendQuery,
    response: { 200: 'Acls', default: 'Error' },
    detail: {
      tags: ['ACL'],
      summary: 'Return an array of all ACL lines',
      description: 'Returns all ACL lines that are configured in specified Frontend.',
      operationId: 'getAllAclFrontend',
    },
  })
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/acls',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllAclFrontendParams,
      query: ServicesModel.replaceAllAclFrontendQuery,
      body: 'Acls',
      response: { 200: 'Acls', 202: 'Acls', 400: 'Error', default: 'Error' },
      detail: {
        tags: ['ACL'],
        summary: 'Replace an ACL list',
        description:
          'Replaces a whole list of ACLs with the list given in parameter for the specified Frontend.',
        operationId: 'replaceAllAclFrontend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/acls/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAclFrontendParams,
      query: ServicesModel.getAclFrontendQuery,
      response: { 200: 'Acl', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['ACL'],
        summary: 'Return one ACL line',
        description: 'Returns one ACL line configuration by its index in the specified Frontend.',
        operationId: 'getAclFrontend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/acls/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAclFrontendParams,
      query: ServicesModel.replaceAclFrontendQuery,
      body: 'Acl',
      response: { 200: 'Acl', 202: 'Acl', 400: 'Error', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['ACL'],
        summary: 'Replace a ACL line',
        description: 'Replaces a ACL line configuration by its index in the specified Frontend.',
        operationId: 'replaceAclFrontend',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/acls/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createAclFrontendParams,
      query: ServicesModel.createAclFrontendQuery,
      body: 'Acl',
      response: { 201: 'Acl', 202: 'Acl', 400: 'Error', 409: 'Error', default: 'Error' },
      detail: {
        tags: ['ACL'],
        summary: 'Add a new ACL line',
        description: 'Adds a new ACL line of the specified type in the specified Frontend.',
        operationId: 'createAclFrontend',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/acls/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteAclFrontendParams,
      query: ServicesModel.deleteAclFrontendQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['ACL'],
        summary: 'Delete a ACL line',
        description: 'Deletes a ACL line configuration by its index from the specified Frontend.',
        operationId: 'deleteAclFrontend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/backend_switching_rules',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getBackendSwitchingRulesParams,
      query: ServicesModel.getBackendSwitchingRulesQuery,
      response: { 200: 'BackendSwitchingRules', default: 'Error' },
      detail: {
        tags: ['BackendSwitchingRule'],
        summary: 'Return an array of all Backend Switching Rules',
        description:
          'Returns all Backend Switching Rules that are configured in specified frontend.',
        operationId: 'getBackendSwitchingRules',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/backend_switching_rules',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceBackendSwitchingRulesParams,
      query: ServicesModel.replaceBackendSwitchingRulesQuery,
      body: 'BackendSwitchingRules',
      response: {
        200: 'BackendSwitchingRules',
        202: 'BackendSwitchingRules',
        400: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['BackendSwitchingRule'],
        summary: 'Replace a Backend Switching Rule list',
        description:
          'Replaces a whole list of Backend Switching Rules with the list given in parameter for the specified frontend.',
        operationId: 'replaceBackendSwitchingRules',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/backend_switching_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getBackendSwitchingRuleParams,
      query: ServicesModel.getBackendSwitchingRuleQuery,
      response: { 200: 'BackendSwitchingRule', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['BackendSwitchingRule'],
        summary: 'Return one Backend Switching Rule',
        description:
          'Returns one Backend Switching Rule configuration by its index in the specified frontend.',
        operationId: 'getBackendSwitchingRule',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/backend_switching_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceBackendSwitchingRuleParams,
      query: ServicesModel.replaceBackendSwitchingRuleQuery,
      body: 'BackendSwitchingRule',
      response: {
        200: 'BackendSwitchingRule',
        202: 'BackendSwitchingRule',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['BackendSwitchingRule'],
        summary: 'Replace a Backend Switching Rule',
        description:
          'Replaces a Backend Switching Rule configuration by its index in the specified frontend.',
        operationId: 'replaceBackendSwitchingRule',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/backend_switching_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createBackendSwitchingRuleParams,
      query: ServicesModel.createBackendSwitchingRuleQuery,
      body: 'BackendSwitchingRule',
      response: {
        201: 'BackendSwitchingRule',
        202: 'BackendSwitchingRule',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['BackendSwitchingRule'],
        summary: 'Add a new Backend Switching Rule',
        description: 'Adds a new Backend Switching Rule in the specified frontend.',
        operationId: 'createBackendSwitchingRule',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/backend_switching_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteBackendSwitchingRuleParams,
      query: ServicesModel.deleteBackendSwitchingRuleQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['BackendSwitchingRule'],
        summary: 'Delete a Backend Switching Rule',
        description:
          'Deletes a Backend Switching Rule configuration by its index from the specified frontend.',
        operationId: 'deleteBackendSwitchingRule',
      },
    },
  )
  .get('/services/haproxy/configuration/frontends/:parent_name/binds', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getAllBindFrontendParams,
    query: ServicesModel.getAllBindFrontendQuery,
    response: { 200: 'Binds', default: 'Error' },
    detail: {
      tags: ['Bind'],
      summary: 'Return an array of binds',
      description: 'Returns all binds that are configured in specified Frontend.',
      operationId: 'getAllBindFrontend',
    },
  })
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/binds',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createBindFrontendParams,
      query: ServicesModel.createBindFrontendQuery,
      body: 'Bind',
      response: { 201: 'Bind', 202: 'Bind', 400: 'Error', 409: 'Error', default: 'Error' },
      detail: {
        tags: ['Bind'],
        summary: 'Add a new bind',
        description: 'Adds a new bind in the specified Frontend.',
        operationId: 'createBindFrontend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/binds/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getBindFrontendParams,
      query: ServicesModel.getBindFrontendQuery,
      response: { 200: 'Bind', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['Bind'],
        summary: 'Return one bind',
        description: 'Returns one bind configuration by its name in the specified Frontend.',
        operationId: 'getBindFrontend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/binds/:name',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceBindFrontendParams,
      query: ServicesModel.replaceBindFrontendQuery,
      body: 'Bind',
      response: { 200: 'Bind', 202: 'Bind', 400: 'Error', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['Bind'],
        summary: 'Replace a bind',
        description: 'Replaces a bind configuration by its name in the specified Frontend.',
        operationId: 'replaceBindFrontend',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/binds/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteBindFrontendParams,
      query: ServicesModel.deleteBindFrontendQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['Bind'],
        summary: 'Delete a bind',
        description: 'Deletes a bind configuration by its name from the specified Frontend.',
        operationId: 'deleteBindFrontend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/captures',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getDeclareCapturesParams,
      query: ServicesModel.getDeclareCapturesQuery,
      response: { 200: 'Captures', default: 'Error' },
      detail: {
        tags: ['DeclareCapture'],
        summary: 'Return an array of all Declare Captures',
        description: 'Returns all Declare Captures that are configured in specified frontend.',
        operationId: 'getDeclareCaptures',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/captures',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceDeclareCapturesParams,
      query: ServicesModel.replaceDeclareCapturesQuery,
      body: 'Captures',
      response: { 200: 'Captures', 202: 'Captures', 400: 'Error', default: 'Error' },
      detail: {
        tags: ['DeclareCapture'],
        summary: 'Replace a Declare Capture list',
        description:
          'Replaces a whole list of Declare Captures with the list given in parameter for the specified frontend.',
        operationId: 'replaceDeclareCaptures',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/captures/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getDeclareCaptureParams,
      query: ServicesModel.getDeclareCaptureQuery,
      response: { 200: 'Capture', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['DeclareCapture'],
        summary: 'Return one Declare Capture',
        description:
          'Returns one Declare Capture configuration by its index in the specified frontend.',
        operationId: 'getDeclareCapture',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/captures/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceDeclareCaptureParams,
      query: ServicesModel.replaceDeclareCaptureQuery,
      body: 'Capture',
      response: { 200: 'Capture', 202: 'Capture', 400: 'Error', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['DeclareCapture'],
        summary: 'Replace a Declare Capture',
        description:
          'Replaces a Declare Capture configuration by its index in the specified frontend.',
        operationId: 'replaceDeclareCapture',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/captures/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createDeclareCaptureParams,
      query: ServicesModel.createDeclareCaptureQuery,
      body: 'Capture',
      response: { 201: 'Capture', 202: 'Capture', 400: 'Error', 409: 'Error', default: 'Error' },
      detail: {
        tags: ['DeclareCapture'],
        summary: 'Add a new Declare Capture',
        description: 'Adds a new Declare Capture in the specified frontend.',
        operationId: 'createDeclareCapture',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/captures/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteDeclareCaptureParams,
      query: ServicesModel.deleteDeclareCaptureQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['DeclareCapture'],
        summary: 'Delete a Declare Capture',
        description:
          'Deletes a Declare Capture configuration by its index from the specified frontend.',
        operationId: 'deleteDeclareCapture',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/filter_configs',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllFilterConfigFrontendParams,
      query: ServicesModel.getAllFilterConfigFrontendQuery,
      response: { 200: 'FilterConfigs', default: 'Error' },
      detail: {
        tags: ['FilterConfig'],
        summary: 'Return an array of all Filter Configs',
        description: 'Returns all Filter Configs that are configured in specified Frontend.',
        operationId: 'getAllFilterConfigFrontend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/filter_configs',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllFilterConfigFrontendParams,
      query: ServicesModel.replaceAllFilterConfigFrontendQuery,
      body: 'FilterConfigs',
      response: { 200: 'FilterConfigs', 202: 'FilterConfigs', 400: 'Error', default: 'Error' },
      detail: {
        tags: ['FilterConfig'],
        summary: 'Replace a Filter Config list',
        description: 'Replaces a whole list of Filter Configs with the list given in parameter',
        operationId: 'replaceAllFilterConfigFrontend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/filter_configs/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getFilterConfigFrontendParams,
      query: ServicesModel.getFilterConfigFrontendQuery,
      response: { 200: 'FilterConfig', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['FilterConfig'],
        summary: 'Return one Filter Config',
        description:
          "Returns one Filter Config configuration by it's index in the specified Frontend.",
        operationId: 'getFilterConfigFrontend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/filter_configs/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceFilterConfigFrontendParams,
      query: ServicesModel.replaceFilterConfigFrontendQuery,
      body: 'FilterConfig',
      response: {
        200: 'FilterConfig',
        202: 'FilterConfig',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['FilterConfig'],
        summary: 'Replace a Filter Config',
        description:
          "Replaces a Filter Config configuration by it's index in the specified Frontend.",
        operationId: 'replaceFilterConfigFrontend',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/filter_configs/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createFilterConfigFrontendParams,
      query: ServicesModel.createFilterConfigFrontendQuery,
      body: 'FilterConfig',
      response: {
        201: 'FilterConfig',
        202: 'FilterConfig',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['FilterConfig'],
        summary: 'Add a new Filter Config',
        description: 'Adds a new Filter Config of the specified class in the specified Frontend.',
        operationId: 'createFilterConfigFrontend',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/filter_configs/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteFilterConfigFrontendParams,
      query: ServicesModel.deleteFilterConfigFrontendQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['FilterConfig'],
        summary: 'Delete a Filter Config',
        description:
          "Deletes a Filter Config configuration by it's index from the specified Frontend.",
        operationId: 'deleteFilterConfigFrontend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/filter_rules',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllFilterRuleFrontendParams,
      query: ServicesModel.getAllFilterRuleFrontendQuery,
      response: { 200: 'FilterRules', default: 'Error' },
      detail: {
        tags: ['FilterRule'],
        summary: 'Return an array of all Filter Rules',
        description: 'Returns all Filter Rules that are configured in specified Frontend.',
        operationId: 'getAllFilterRuleFrontend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/filter_rules',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllFilterRuleFrontendParams,
      query: ServicesModel.replaceAllFilterRuleFrontendQuery,
      body: 'FilterRules',
      response: { 200: 'FilterRules', 202: 'FilterRules', 400: 'Error', default: 'Error' },
      detail: {
        tags: ['FilterRule'],
        summary: 'Replace a Filter Rule list',
        description: 'Replaces a whole list of Filter Rules with the list given in parameter',
        operationId: 'replaceAllFilterRuleFrontend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/filter_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getFilterRuleFrontendParams,
      query: ServicesModel.getFilterRuleFrontendQuery,
      response: { 200: 'FilterRule', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['FilterRule'],
        summary: 'Return one Filter Rule',
        description:
          "Returns one Filter Rule configuration by it's index in the specified Frontend.",
        operationId: 'getFilterRuleFrontend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/filter_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceFilterRuleFrontendParams,
      query: ServicesModel.replaceFilterRuleFrontendQuery,
      body: 'FilterRule',
      response: {
        200: 'FilterRule',
        202: 'FilterRule',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['FilterRule'],
        summary: 'Replace a Filter Rule',
        description:
          "Replaces a Filter Rule configuration by it's index in the specified Frontend.",
        operationId: 'replaceFilterRuleFrontend',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/filter_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createFilterRuleFrontendParams,
      query: ServicesModel.createFilterRuleFrontendQuery,
      body: 'FilterRule',
      response: {
        201: 'FilterRule',
        202: 'FilterRule',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['FilterRule'],
        summary: 'Add a new Filter Rule',
        description: 'Adds a new Filter Rule in the specified Frontend.',
        operationId: 'createFilterRuleFrontend',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/filter_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteFilterRuleFrontendParams,
      query: ServicesModel.deleteFilterRuleFrontendQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['FilterRule'],
        summary: 'Delete a Filter Rule',
        description:
          "Deletes a Filter Rule configuration by it's index from the specified Frontend.",
        operationId: 'deleteFilterRuleFrontend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/filter_sequences',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllFilterSequenceFrontendParams,
      query: ServicesModel.getAllFilterSequenceFrontendQuery,
      response: { 200: 'FilterSequences', default: 'Error' },
      detail: {
        tags: ['FilterSequence'],
        summary: 'Return an array of all Filter Sequences',
        description: 'Returns all Filter Sequences that are configured in specified Frontend.',
        operationId: 'getAllFilterSequenceFrontend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/filter_sequences',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllFilterSequenceFrontendParams,
      query: ServicesModel.replaceAllFilterSequenceFrontendQuery,
      body: 'FilterSequences',
      response: { 200: 'FilterSequences', 202: 'FilterSequences', 400: 'Error', default: 'Error' },
      detail: {
        tags: ['FilterSequence'],
        summary: 'Replace a Filter Sequence list',
        description: 'Replaces a whole list of Filter Sequences with the list given in parameter',
        operationId: 'replaceAllFilterSequenceFrontend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/filter_sequences/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getFilterSequenceFrontendParams,
      query: ServicesModel.getFilterSequenceFrontendQuery,
      response: { 200: 'FilterSequence', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['FilterSequence'],
        summary: 'Return one Filter Sequence',
        description:
          "Returns one Filter Sequence configuration by it's index in the specified Frontend.",
        operationId: 'getFilterSequenceFrontend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/filter_sequences/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceFilterSequenceFrontendParams,
      query: ServicesModel.replaceFilterSequenceFrontendQuery,
      body: 'FilterSequence',
      response: {
        200: 'FilterSequence',
        202: 'FilterSequence',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['FilterSequence'],
        summary: 'Replace a Filter Sequence',
        description:
          "Replaces a Filter Sequence configuration by it's index in the specified Frontend.",
        operationId: 'replaceFilterSequenceFrontend',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/filter_sequences/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createFilterSequenceFrontendParams,
      query: ServicesModel.createFilterSequenceFrontendQuery,
      body: 'FilterSequence',
      response: {
        201: 'FilterSequence',
        202: 'FilterSequence',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['FilterSequence'],
        summary: 'Add a new Filter Sequence',
        description: 'Adds a new Filter Sequence in the specified Frontend.',
        operationId: 'createFilterSequenceFrontend',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/filter_sequences/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteFilterSequenceFrontendParams,
      query: ServicesModel.deleteFilterSequenceFrontendQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['FilterSequence'],
        summary: 'Delete a Filter Sequence',
        description:
          "Deletes a Filter Sequence configuration by it's index from the specified Frontend.",
        operationId: 'deleteFilterSequenceFrontend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/filters',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllFilterFrontendParams,
      query: ServicesModel.getAllFilterFrontendQuery,
      response: { 200: 'Filters', default: 'Error' },
      detail: {
        tags: ['Filter'],
        summary: 'Return an array of all Filters',
        description: 'Returns all Filters that are configured in specified Frontend.',
        operationId: 'getAllFilterFrontend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/filters',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllFilterFrontendParams,
      query: ServicesModel.replaceAllFilterFrontendQuery,
      body: 'Filters',
      response: { 200: 'Filters', 202: 'Filters', 400: 'Error', default: 'Error' },
      detail: {
        tags: ['Filter'],
        summary: 'Replace a Filter list',
        description:
          'Replaces a whole list of Filters with the list given in parameter for the specified Frontend.',
        operationId: 'replaceAllFilterFrontend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/filters/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getFilterFrontendParams,
      query: ServicesModel.getFilterFrontendQuery,
      response: { 200: 'Filter', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['Filter'],
        summary: 'Return one Filter',
        description: 'Returns one Filter configuration by its index in the specified Frontend.',
        operationId: 'getFilterFrontend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/filters/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceFilterFrontendParams,
      query: ServicesModel.replaceFilterFrontendQuery,
      body: 'Filter',
      response: { 200: 'Filter', 202: 'Filter', 400: 'Error', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['Filter'],
        summary: 'Replace a Filter',
        description: 'Replaces a Filter configuration by its index in the specified Frontend.',
        operationId: 'replaceFilterFrontend',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/filters/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createFilterFrontendParams,
      query: ServicesModel.createFilterFrontendQuery,
      body: 'Filter',
      response: { 201: 'Filter', 202: 'Filter', 400: 'Error', 409: 'Error', default: 'Error' },
      detail: {
        tags: ['Filter'],
        summary: 'Add a new Filter',
        description: 'Adds a new Filter of the specified type in the specified Frontend.',
        operationId: 'createFilterFrontend',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/filters/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteFilterFrontendParams,
      query: ServicesModel.deleteFilterFrontendQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['Filter'],
        summary: 'Delete a Filter',
        description: 'Deletes a Filter configuration by its index from the specified Frontend.',
        operationId: 'deleteFilterFrontend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/force_be_switches',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllForceBeSwitchesParams,
      query: ServicesModel.getAllForceBeSwitchesQuery,
      response: { 200: 'ForceBeSwitches', default: 'Error' },
      detail: {
        tags: ['ForceBeSwitch'],
        summary: 'Return an array of force-be-switch rules',
        description: 'Returns all force-be-switch rules configured on the specified frontend.',
        operationId: 'getAllForceBeSwitches',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/force_be_switches',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createForceBeSwitchParams,
      query: ServicesModel.createForceBeSwitchQuery,
      body: 'ForceBeSwitch',
      response: {
        201: 'ForceBeSwitch',
        202: 'ForceBeSwitch',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['ForceBeSwitch'],
        summary: 'Add a new force-be-switch rule',
        description: 'Adds a new force-be-switch rule on the specified frontend.',
        operationId: 'createForceBeSwitch',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/force_be_switches/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getForceBeSwitchParams,
      query: ServicesModel.getForceBeSwitchQuery,
      response: { 200: 'ForceBeSwitch', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['ForceBeSwitch'],
        summary: 'Return one force-be-switch rule',
        description:
          'Returns a single force-be-switch rule by its index on the specified frontend.',
        operationId: 'getForceBeSwitch',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/force_be_switches/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceForceBeSwitchParams,
      query: ServicesModel.replaceForceBeSwitchQuery,
      body: 'ForceBeSwitch',
      response: {
        200: 'ForceBeSwitch',
        202: 'ForceBeSwitch',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['ForceBeSwitch'],
        summary: 'Replace a force-be-switch rule',
        description: 'Replaces a force-be-switch rule by its index on the specified frontend.',
        operationId: 'replaceForceBeSwitch',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/force_be_switches/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteForceBeSwitchParams,
      query: ServicesModel.deleteForceBeSwitchQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['ForceBeSwitch'],
        summary: 'Delete a force-be-switch rule',
        description: 'Deletes a force-be-switch rule by its index on the specified frontend.',
        operationId: 'deleteForceBeSwitch',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/http_after_response_rules',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllHTTPAfterResponseRuleFrontendParams,
      query: ServicesModel.getAllHTTPAfterResponseRuleFrontendQuery,
      response: { 200: 'HttpAfterResponseRules', default: 'Error' },
      detail: {
        tags: ['HTTPAfterResponseRule'],
        summary: 'Return an array of all HTTP After Response Rules',
        description:
          'Returns all HTTP After Response Rules that are configured in specified Frontend.',
        operationId: 'getAllHTTPAfterResponseRuleFrontend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/http_after_response_rules',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllHTTPAfterResponseRuleFrontendParams,
      query: ServicesModel.replaceAllHTTPAfterResponseRuleFrontendQuery,
      body: 'HttpAfterResponseRules',
      response: {
        200: 'HttpAfterResponseRules',
        202: 'HttpAfterResponseRules',
        400: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HTTPAfterResponseRule'],
        summary: 'Replace an HTTP After Response Rule list',
        description:
          'Replaces a whole list of HTTP After Response Rules with the list given in parameter for the specified Frontend.',
        operationId: 'replaceAllHTTPAfterResponseRuleFrontend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/http_after_response_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getHTTPAfterResponseRuleFrontendParams,
      query: ServicesModel.getHTTPAfterResponseRuleFrontendQuery,
      response: { 200: 'HttpAfterResponseRule', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['HTTPAfterResponseRule'],
        summary: 'Return one HTTP After Response Rule',
        description:
          'Returns one HTTP After Response Rule configuration by its index in the specified Frontend.',
        operationId: 'getHTTPAfterResponseRuleFrontend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/http_after_response_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceHTTPAfterResponseRuleFrontendParams,
      query: ServicesModel.replaceHTTPAfterResponseRuleFrontendQuery,
      body: 'HttpAfterResponseRule',
      response: {
        200: 'HttpAfterResponseRule',
        202: 'HttpAfterResponseRule',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HTTPAfterResponseRule'],
        summary: 'Replace a HTTP After Response Rule',
        description:
          'Replaces a HTTP After Response Rule configuration by its index in the specified Frontend.',
        operationId: 'replaceHTTPAfterResponseRuleFrontend',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/http_after_response_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createHTTPAfterResponseRuleFrontendParams,
      query: ServicesModel.createHTTPAfterResponseRuleFrontendQuery,
      body: 'HttpAfterResponseRule',
      response: {
        201: 'HttpAfterResponseRule',
        202: 'HttpAfterResponseRule',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HTTPAfterResponseRule'],
        summary: 'Add a new HTTP After Response Rule',
        description:
          'Adds a new HTTP After Response Rule of the specified type in the specified Frontend.',
        operationId: 'createHTTPAfterResponseRuleFrontend',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/http_after_response_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteHTTPAfterResponseRuleFrontendParams,
      query: ServicesModel.deleteHTTPAfterResponseRuleFrontendQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['HTTPAfterResponseRule'],
        summary: 'Delete a HTTP After Response Rule',
        description:
          'Deletes a HTTP After Response Rule configuration by its index from the specified Frontend.',
        operationId: 'deleteHTTPAfterResponseRuleFrontend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/http_error_rules',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllHTTPErrorRuleFrontendParams,
      query: ServicesModel.getAllHTTPErrorRuleFrontendQuery,
      response: { 200: 'HttpErrorRules', default: 'Error' },
      detail: {
        tags: ['HTTPErrorRule'],
        summary: 'Return an array of all HTTP Error Rules',
        description: 'Returns all HTTP Error Rules that are configured in specified Frontend.',
        operationId: 'getAllHTTPErrorRuleFrontend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/http_error_rules',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllHTTPErrorRuleFrontendParams,
      query: ServicesModel.replaceAllHTTPErrorRuleFrontendQuery,
      body: 'HttpErrorRules',
      response: { 200: 'HttpErrorRules', 202: 'HttpErrorRules', 400: 'Error', default: 'Error' },
      detail: {
        tags: ['HTTPErrorRule'],
        summary: 'Replace an HTTP Error Rule list',
        description:
          'Replaces a whole list of HTTP Error Rules with the list given in parameter for the specified Frontend.',
        operationId: 'replaceAllHTTPErrorRuleFrontend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/http_error_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getHTTPErrorRuleFrontendParams,
      query: ServicesModel.getHTTPErrorRuleFrontendQuery,
      response: { 200: 'HttpErrorRule', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['HTTPErrorRule'],
        summary: 'Return one HTTP Error Rule',
        description:
          'Returns one HTTP Error Rule configuration by its index in the specified Frontend.',
        operationId: 'getHTTPErrorRuleFrontend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/http_error_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceHTTPErrorRuleFrontendParams,
      query: ServicesModel.replaceHTTPErrorRuleFrontendQuery,
      body: 'HttpErrorRule',
      response: {
        200: 'HttpErrorRule',
        202: 'HttpErrorRule',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HTTPErrorRule'],
        summary: 'Replace a HTTP Error Rule',
        description:
          'Replaces a HTTP Error Rule configuration by its index in the specified Frontend.',
        operationId: 'replaceHTTPErrorRuleFrontend',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/http_error_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createHTTPErrorRuleFrontendParams,
      query: ServicesModel.createHTTPErrorRuleFrontendQuery,
      body: 'HttpErrorRule',
      response: {
        201: 'HttpErrorRule',
        202: 'HttpErrorRule',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HTTPErrorRule'],
        summary: 'Add a new HTTP Error Rule',
        description: 'Adds a new HTTP Error Rule of the specified type in the specified Frontend.',
        operationId: 'createHTTPErrorRuleFrontend',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/http_error_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteHTTPErrorRuleFrontendParams,
      query: ServicesModel.deleteHTTPErrorRuleFrontendQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['HTTPErrorRule'],
        summary: 'Delete a HTTP Error Rule',
        description:
          'Deletes a HTTP Error Rule configuration by its index from the specified Frontend.',
        operationId: 'deleteHTTPErrorRuleFrontend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/http_request_rules',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllHTTPRequestRuleFrontendParams,
      query: ServicesModel.getAllHTTPRequestRuleFrontendQuery,
      response: { 200: 'HttpRequestRules', default: 'Error' },
      detail: {
        tags: ['HTTPRequestRule'],
        summary: 'Return an array of all HTTP Request Rules',
        description: 'Returns all HTTP Request Rules that are configured in specified Frontend.',
        operationId: 'getAllHTTPRequestRuleFrontend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/http_request_rules',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllHTTPRequestRuleFrontendParams,
      query: ServicesModel.replaceAllHTTPRequestRuleFrontendQuery,
      body: 'HttpRequestRules',
      response: {
        200: 'HttpRequestRules',
        202: 'HttpRequestRules',
        400: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HTTPRequestRule'],
        summary: 'Replace an HTTP Request Rule list',
        description:
          'Replaces a whole list of HTTP Request Rules with the list given in parameter for the specified Frontend.',
        operationId: 'replaceAllHTTPRequestRuleFrontend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/http_request_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getHTTPRequestRuleFrontendParams,
      query: ServicesModel.getHTTPRequestRuleFrontendQuery,
      response: { 200: 'HttpRequestRule', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['HTTPRequestRule'],
        summary: 'Return one HTTP Request Rule',
        description:
          'Returns one HTTP Request Rule configuration by its index in the specified Frontend.',
        operationId: 'getHTTPRequestRuleFrontend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/http_request_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceHTTPRequestRuleFrontendParams,
      query: ServicesModel.replaceHTTPRequestRuleFrontendQuery,
      body: 'HttpRequestRule',
      response: {
        200: 'HttpRequestRule',
        202: 'HttpRequestRule',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HTTPRequestRule'],
        summary: 'Replace a HTTP Request Rule',
        description:
          'Replaces a HTTP Request Rule configuration by its index in the specified Frontend.',
        operationId: 'replaceHTTPRequestRuleFrontend',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/http_request_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createHTTPRequestRuleFrontendParams,
      query: ServicesModel.createHTTPRequestRuleFrontendQuery,
      body: 'HttpRequestRule',
      response: {
        201: 'HttpRequestRule',
        202: 'HttpRequestRule',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HTTPRequestRule'],
        summary: 'Add a new HTTP Request Rule',
        description:
          'Adds a new HTTP Request Rule of the specified type in the specified Frontend.',
        operationId: 'createHTTPRequestRuleFrontend',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/http_request_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteHTTPRequestRuleFrontendParams,
      query: ServicesModel.deleteHTTPRequestRuleFrontendQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['HTTPRequestRule'],
        summary: 'Delete a HTTP Request Rule',
        description:
          'Deletes a HTTP Request Rule configuration by its index from the specified Frontend.',
        operationId: 'deleteHTTPRequestRuleFrontend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/http_response_rules',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllHTTPResponseRuleFrontendParams,
      query: ServicesModel.getAllHTTPResponseRuleFrontendQuery,
      response: { 200: 'HttpResponseRules', default: 'Error' },
      detail: {
        tags: ['HTTPResponseRule'],
        summary: 'Return an array of all HTTP Response Rules',
        description: 'Returns all HTTP Response Rules that are configured in specified Frontend.',
        operationId: 'getAllHTTPResponseRuleFrontend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/http_response_rules',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllHTTPResponseRuleFrontendParams,
      query: ServicesModel.replaceAllHTTPResponseRuleFrontendQuery,
      body: 'HttpResponseRules',
      response: {
        200: 'HttpResponseRules',
        202: 'HttpResponseRules',
        400: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HTTPResponseRule'],
        summary: 'Replace an HTTP Response Rule list',
        description:
          'Replaces a whole list of HTTP Response Rules with the list given in parameter for the specified Frontend.',
        operationId: 'replaceAllHTTPResponseRuleFrontend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/http_response_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getHTTPResponseRuleFrontendParams,
      query: ServicesModel.getHTTPResponseRuleFrontendQuery,
      response: { 200: 'HttpResponseRule', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['HTTPResponseRule'],
        summary: 'Return one HTTP Response Rule',
        description:
          'Returns one HTTP Response Rule configuration by its index in the specified Frontend.',
        operationId: 'getHTTPResponseRuleFrontend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/http_response_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceHTTPResponseRuleFrontendParams,
      query: ServicesModel.replaceHTTPResponseRuleFrontendQuery,
      body: 'HttpResponseRule',
      response: {
        200: 'HttpResponseRule',
        202: 'HttpResponseRule',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HTTPResponseRule'],
        summary: 'Replace a HTTP Response Rule',
        description:
          'Replaces a HTTP Response Rule configuration by its index in the specified Frontend.',
        operationId: 'replaceHTTPResponseRuleFrontend',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/http_response_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createHTTPResponseRuleFrontendParams,
      query: ServicesModel.createHTTPResponseRuleFrontendQuery,
      body: 'HttpResponseRule',
      response: {
        201: 'HttpResponseRule',
        202: 'HttpResponseRule',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HTTPResponseRule'],
        summary: 'Add a new HTTP Response Rule',
        description:
          'Adds a new HTTP Response Rule of the specified type in the specified Frontend.',
        operationId: 'createHTTPResponseRuleFrontend',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/http_response_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteHTTPResponseRuleFrontendParams,
      query: ServicesModel.deleteHTTPResponseRuleFrontendQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['HTTPResponseRule'],
        summary: 'Delete a HTTP Response Rule',
        description:
          'Deletes a HTTP Response Rule configuration by its index from the specified Frontend.',
        operationId: 'deleteHTTPResponseRuleFrontend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/log_targets',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllLogTargetFrontendParams,
      query: ServicesModel.getAllLogTargetFrontendQuery,
      response: { 200: 'LogTargets', default: 'Error' },
      detail: {
        tags: ['LogTarget'],
        summary: 'Return an array of all Log Targets',
        description: 'Returns all Log Targets that are configured in specified Frontend.',
        operationId: 'getAllLogTargetFrontend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/log_targets',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllLogTargetFrontendParams,
      query: ServicesModel.replaceAllLogTargetFrontendQuery,
      body: 'LogTargets',
      response: { 200: 'LogTargets', 202: 'LogTargets', 400: 'Error', default: 'Error' },
      detail: {
        tags: ['LogTarget'],
        summary: 'Replace a Log Target list',
        description:
          'Replaces a whole list of Log Targets with the list given in parameter for the specified Frontend.',
        operationId: 'replaceAllLogTargetFrontend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/log_targets/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getLogTargetFrontendParams,
      query: ServicesModel.getLogTargetFrontendQuery,
      response: { 200: 'LogTarget', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['LogTarget'],
        summary: 'Return one Log Target',
        description: 'Returns one Log Target configuration by its index in the specified Frontend.',
        operationId: 'getLogTargetFrontend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/log_targets/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceLogTargetFrontendParams,
      query: ServicesModel.replaceLogTargetFrontendQuery,
      body: 'LogTarget',
      response: {
        200: 'LogTarget',
        202: 'LogTarget',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['LogTarget'],
        summary: 'Replace a Log Target',
        description: 'Replaces a Log Target configuration by its index in the specified Frontend.',
        operationId: 'replaceLogTargetFrontend',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/log_targets/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createLogTargetFrontendParams,
      query: ServicesModel.createLogTargetFrontendQuery,
      body: 'LogTarget',
      response: {
        201: 'LogTarget',
        202: 'LogTarget',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['LogTarget'],
        summary: 'Add a new Log Target',
        description: 'Adds a new Log Target of the specified type in the specified Frontend.',
        operationId: 'createLogTargetFrontend',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/log_targets/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteLogTargetFrontendParams,
      query: ServicesModel.deleteLogTargetFrontendQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['LogTarget'],
        summary: 'Delete a Log Target',
        description: 'Deletes a Log Target configuration by its index from the specified Frontend.',
        operationId: 'deleteLogTargetFrontend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/quic_initial_rules',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllQUICInitialRuleFrontendParams,
      query: ServicesModel.getAllQUICInitialRuleFrontendQuery,
      response: { 200: 'QuicInitialRules', default: 'Error' },
      detail: {
        tags: ['QUICInitialRule'],
        summary: 'Return an array of all QUIC Initial Rules',
        description: 'Returns all QUIC Initial Rules that are configured in specified Frontend.',
        operationId: 'getAllQUICInitialRuleFrontend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/quic_initial_rules',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllQUICInitialRuleFrontendParams,
      query: ServicesModel.replaceAllQUICInitialRuleFrontendQuery,
      body: 'QuicInitialRules',
      response: {
        200: 'QuicInitialRules',
        202: 'QuicInitialRules',
        400: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['QUICInitialRule'],
        summary: 'Replace a QUIC Initial Rule list',
        description:
          'Replaces a whole list of QUIC Initial Rules with the list given in parameter for the specified Frontend.',
        operationId: 'replaceAllQUICInitialRuleFrontend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/quic_initial_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getQUICInitialRuleFrontendParams,
      query: ServicesModel.getQUICInitialRuleFrontendQuery,
      response: { 200: 'QuicInitialRule', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['QUICInitialRule'],
        summary: 'Return one QUIC Initial Rule',
        description:
          'Returns one QUIC Initial Rule configuration by its index in the specified Frontend.',
        operationId: 'getQUICInitialRuleFrontend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/quic_initial_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceQUICInitialRuleFrontendParams,
      query: ServicesModel.replaceQUICInitialRuleFrontendQuery,
      body: 'QuicInitialRule',
      response: {
        200: 'QuicInitialRule',
        202: 'QuicInitialRule',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['QUICInitialRule'],
        summary: 'Replace a QUIC Initial Rule',
        description:
          'Replaces a QUIC Initial Rule configuration by its index in the specified Frontend.',
        operationId: 'replaceQUICInitialRuleFrontend',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/quic_initial_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createQUICInitialRuleFrontendParams,
      query: ServicesModel.createQUICInitialRuleFrontendQuery,
      body: 'QuicInitialRule',
      response: {
        201: 'QuicInitialRule',
        202: 'QuicInitialRule',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['QUICInitialRule'],
        summary: 'Add a new QUIC Initial Rule',
        description:
          'Adds a new QUIC Initial Rule of the specified type in the specified Frontend.',
        operationId: 'createQUICInitialRuleFrontend',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/quic_initial_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteQUICInitialRuleFrontendParams,
      query: ServicesModel.deleteQUICInitialRuleFrontendQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['QUICInitialRule'],
        summary: 'Delete a QUIC Initial Rule',
        description:
          'Deletes a QUIC Initial Rule configuration by its index from the specified Frontend.',
        operationId: 'deleteQUICInitialRuleFrontend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/ssl_front_uses',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllSSLFrontUsesParams,
      query: ServicesModel.getAllSSLFrontUsesQuery,
      response: { 200: 'SslFrontUses', default: 'Error' },
      detail: {
        tags: ['SSLFrontUse'],
        summary: 'Return an array of all SSL Front Uses',
        description: 'Returns all SSL Front Uses that are configured in specified Frontend.',
        operationId: 'getAllSSLFrontUses',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/ssl_front_uses',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createSSLFrontUseParams,
      query: ServicesModel.createSSLFrontUseQuery,
      body: 'SslFrontUse',
      response: {
        201: 'SslFrontUse',
        202: 'SslFrontUse',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['SSLFrontUse'],
        summary: 'Add a new SSL Front Use',
        description: 'Adds a new SSL Front Use in the specified Frontend.',
        operationId: 'createSSLFrontUse',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/ssl_front_uses/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getSSLFrontUseParams,
      query: ServicesModel.getSSLFrontUseQuery,
      response: { 200: 'SslFrontUse', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['SSLFrontUse'],
        summary: 'Return one SSL Front Use',
        description:
          'Returns one SSL Front Use configuration by its index in the specified Frontend.',
        operationId: 'getSSLFrontUse',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/ssl_front_uses/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceSSLFrontUseParams,
      query: ServicesModel.replaceSSLFrontUseQuery,
      body: 'SslFrontUse',
      response: {
        200: 'SslFrontUse',
        202: 'SslFrontUse',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['SSLFrontUse'],
        summary: 'Replace a SSL Front Use',
        description:
          'Replaces a SSL Front Use configuration by its index in the specified Frontend.',
        operationId: 'replaceSSLFrontUse',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/ssl_front_uses/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteSSLFrontUseParams,
      query: ServicesModel.deleteSSLFrontUseQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['SSLFrontUse'],
        summary: 'Delete a SSL Front Use',
        description:
          'Deletes a SSL Front Use configuration by its index from the specified Frontend.',
        operationId: 'deleteSSLFrontUse',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/tcp_request_rules',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllTCPRequestRuleFrontendParams,
      query: ServicesModel.getAllTCPRequestRuleFrontendQuery,
      response: { 200: 'TcpRequestRules', default: 'Error' },
      detail: {
        tags: ['TCPRequestRule'],
        summary: 'Return an array of all TCP Request Rules',
        description: 'Returns all TCP Request Rules that are configured in specified Frontend.',
        operationId: 'getAllTCPRequestRuleFrontend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/tcp_request_rules',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllTCPRequestRuleFrontendParams,
      query: ServicesModel.replaceAllTCPRequestRuleFrontendQuery,
      body: 'TcpRequestRules',
      response: { 200: 'TcpRequestRules', 202: 'TcpRequestRules', 400: 'Error', default: 'Error' },
      detail: {
        tags: ['TCPRequestRule'],
        summary: 'Replace a TCP Request Rule list',
        description:
          'Replaces a whole list of TCP Request Rules with the list given in parameter for the specified Frontend.',
        operationId: 'replaceAllTCPRequestRuleFrontend',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/tcp_request_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getTCPRequestRuleFrontendParams,
      query: ServicesModel.getTCPRequestRuleFrontendQuery,
      response: { 200: 'TcpRequestRule', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['TCPRequestRule'],
        summary: 'Return one TCP Request Rule',
        description:
          'Returns one TCP Request Rule configuration by its index in the specified Frontend.',
        operationId: 'getTCPRequestRuleFrontend',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/tcp_request_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceTCPRequestRuleFrontendParams,
      query: ServicesModel.replaceTCPRequestRuleFrontendQuery,
      body: 'TcpRequestRule',
      response: {
        200: 'TcpRequestRule',
        202: 'TcpRequestRule',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['TCPRequestRule'],
        summary: 'Replace a TCP Request Rule',
        description:
          'Replaces a TCP Request Rule configuration by its index in the specified Frontend.',
        operationId: 'replaceTCPRequestRuleFrontend',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/tcp_request_rules/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createTCPRequestRuleFrontendParams,
      query: ServicesModel.createTCPRequestRuleFrontendQuery,
      body: 'TcpRequestRule',
      response: {
        201: 'TcpRequestRule',
        202: 'TcpRequestRule',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['TCPRequestRule'],
        summary: 'Add a new TCP Request Rule',
        description: 'Adds a new TCP Request Rule of the specified type in the specified Frontend.',
        operationId: 'createTCPRequestRuleFrontend',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/tcp_request_rules/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteTCPRequestRuleFrontendParams,
      query: ServicesModel.deleteTCPRequestRuleFrontendQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['TCPRequestRule'],
        summary: 'Delete a TCP Request Rule',
        description:
          'Deletes a TCP Request Rule configuration by its index from the specified Frontend.',
        operationId: 'deleteTCPRequestRuleFrontend',
      },
    },
  )
  .get('/services/haproxy/configuration/global', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.getGlobalQuery,
    response: { 200: 'Global', default: 'Error' },
    detail: {
      tags: ['Global'],
      summary: 'Return a global part of configuration',
      description: 'Returns global part of configuration.',
      operationId: 'getGlobal',
    },
  })
  .put('/services/haproxy/configuration/global', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.replaceGlobalQuery,
    body: 'Global',
    response: { 200: 'Global', 202: 'Global', 400: 'Error', default: 'Error' },
    detail: {
      tags: ['Global'],
      summary: 'Replace global',
      description: 'Replace global part of config.',
      operationId: 'replaceGlobal',
    },
  })
  .get('/services/haproxy/configuration/global/log_targets', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.getAllLogTargetGlobalQuery,
    response: { 200: 'LogTargets', default: 'Error' },
    detail: {
      tags: ['LogTarget'],
      summary: 'Return an array of all global Log Targets',
      description: 'Returns all Log Targets that are configured in the global section.',
      operationId: 'getAllLogTargetGlobal',
    },
  })
  .put('/services/haproxy/configuration/global/log_targets', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.replaceAllLogTargetGlobalQuery,
    body: 'LogTargets',
    response: { 200: 'LogTargets', 202: 'LogTargets', 400: 'Error', default: 'Error' },
    detail: {
      tags: ['LogTarget'],
      summary: 'Replace a global Log Target list',
      description: 'Replaces a whole list of global Log Targets with the list given in parameter.',
      operationId: 'replaceAllLogTargetGlobal',
    },
  })
  .get('/services/haproxy/configuration/global/log_targets/:index', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getLogTargetGlobalParams,
    query: ServicesModel.getLogTargetGlobalQuery,
    response: { 200: 'LogTarget', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['LogTarget'],
      summary: 'Return one global Log Target',
      description: 'Returns one global Log Target configuration by its index.',
      operationId: 'getLogTargetGlobal',
    },
  })
  .put(
    '/services/haproxy/configuration/global/log_targets/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceLogTargetGlobalParams,
      query: ServicesModel.replaceLogTargetGlobalQuery,
      body: 'LogTarget',
      response: {
        200: 'LogTarget',
        202: 'LogTarget',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['LogTarget'],
        summary: 'Replace a global Log Target',
        description: 'Replaces a global Log Target configuration by its index.',
        operationId: 'replaceLogTargetGlobal',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/global/log_targets/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createLogTargetGlobalParams,
      query: ServicesModel.createLogTargetGlobalQuery,
      body: 'LogTarget',
      response: {
        201: 'LogTarget',
        202: 'LogTarget',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['LogTarget'],
        summary: 'Add a new global Log Target',
        description: 'Adds a new global Log Target.',
        operationId: 'createLogTargetGlobal',
      },
    },
  )
  .delete('/services/haproxy/configuration/global/log_targets/:index', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deleteLogTargetGlobalParams,
    query: ServicesModel.deleteLogTargetGlobalQuery,
    response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['LogTarget'],
      summary: 'Delete a global Log Target',
      description: 'Deletes a global Log Target configuration by its index.',
      operationId: 'deleteLogTargetGlobal',
    },
  })
  .get('/services/haproxy/configuration/groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.getGroupsQuery,
    response: { 200: 'Groups', default: 'Error' },
    detail: {
      tags: ['Group'],
      summary: 'Return an array of groups',
      description: 'Returns an array of all groups belonging to the specified userlist.',
      operationId: 'getGroups',
    },
  })
  .post('/services/haproxy/configuration/groups', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.createGroupQuery,
    body: 'Group',
    response: { 201: 'Group', 202: 'Group', 400: 'Error', 409: 'Error', default: 'Error' },
    detail: {
      tags: ['Group'],
      summary: 'Add a group',
      description: 'Adds a new group to the specified userlist.',
      operationId: 'createGroup',
    },
  })
  .get('/services/haproxy/configuration/groups/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getGroupParams,
    query: ServicesModel.getGroupQuery,
    response: { 200: 'Group', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Group'],
      summary: 'Return a group',
      description: 'Returns one group from the specified userlist by name.',
      operationId: 'getGroup',
    },
  })
  .put('/services/haproxy/configuration/groups/:name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.replaceGroupParams,
    query: ServicesModel.replaceGroupQuery,
    body: 'Group',
    response: { 200: 'Group', 202: 'Group', 400: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Group'],
      summary: 'Replace a group',
      description: 'Replaces a group in the specified userlist by name.',
      operationId: 'replaceGroup',
    },
  })
  .delete('/services/haproxy/configuration/groups/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deleteGroupParams,
    query: ServicesModel.deleteGroupQuery,
    response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Group'],
      summary: 'Delete a group',
      description: 'Deletes a group from the specified userlist by name.',
      operationId: 'deleteGroup',
    },
  })
  .get('/services/haproxy/configuration/healthchecks', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.getHealthChecksQuery,
    response: { 200: 'HealthChecks', default: 'Error' },
    detail: {
      tags: ['HealthCheck'],
      summary: 'Return an array of health checks',
      description: 'Returns an array of all configured health checks.',
      operationId: 'getHealthChecks',
    },
  })
  .post('/services/haproxy/configuration/healthchecks', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.createHealthCheckQuery,
    body: 'HealthCheck',
    response: {
      201: 'HealthCheck',
      202: 'HealthCheck',
      400: 'Error',
      409: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['HealthCheck'],
      summary: 'Add a health check',
      description: 'Adds a new health check to the configuration file.',
      operationId: 'createHealthCheck',
    },
  })
  .get('/services/haproxy/configuration/healthchecks/:parent_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getHealthCheckParams,
    query: ServicesModel.getHealthCheckQuery,
    response: { 200: 'HealthCheck', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['HealthCheck'],
      summary: 'Return a health check',
      description: 'Returns one health check configuration by its name.',
      operationId: 'getHealthCheck',
    },
  })
  .put(
    '/services/haproxy/configuration/healthchecks/:parent_name',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceHealthCheckParams,
      query: ServicesModel.replaceHealthCheckQuery,
      body: 'HealthCheck',
      response: {
        200: 'HealthCheck',
        202: 'HealthCheck',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HealthCheck'],
        summary: 'Replace a health check',
        description: 'Replaces a health check configuration by its name.',
        operationId: 'replaceHealthCheck',
      },
    },
  )
  .delete('/services/haproxy/configuration/healthchecks/:parent_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deleteHealthCheckParams,
    query: ServicesModel.deleteHealthCheckQuery,
    response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['HealthCheck'],
      summary: 'Delete a health check',
      description: 'Deletes a health check from the configuration by its name.',
      operationId: 'deleteHealthCheck',
    },
  })
  .get(
    '/services/haproxy/configuration/healthchecks/:parent_name/http_checks',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllHTTPCheckHealthcheckParams,
      query: ServicesModel.getAllHTTPCheckHealthcheckQuery,
      response: { 200: 'HttpChecks', default: 'Error' },
      detail: {
        tags: ['HTTPCheck'],
        summary: 'Return an array of all HTTP Checks',
        description: 'Returns all HTTP Checks that are configured in specified Healthcheck.',
        operationId: 'getAllHTTPCheckHealthcheck',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/healthchecks/:parent_name/http_checks',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllHTTPCheckHealthcheckParams,
      query: ServicesModel.replaceAllHTTPCheckHealthcheckQuery,
      body: 'HttpChecks',
      response: { 200: 'HttpChecks', 202: 'HttpChecks', 400: 'Error', default: 'Error' },
      detail: {
        tags: ['HTTPCheck'],
        summary: 'Replace an HTTP Check list',
        description:
          'Replaces a whole list of HTTP Checks with the list given in parameter for the specified Healthcheck.',
        operationId: 'replaceAllHTTPCheckHealthcheck',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/healthchecks/:parent_name/http_checks/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getHTTPCheckHealthcheckParams,
      query: ServicesModel.getHTTPCheckHealthcheckQuery,
      response: { 200: 'HttpCheck', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['HTTPCheck'],
        summary: 'Return one HTTP Check',
        description:
          'Returns one HTTP Check configuration by its index in the specified Healthcheck.',
        operationId: 'getHTTPCheckHealthcheck',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/healthchecks/:parent_name/http_checks/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceHTTPCheckHealthcheckParams,
      query: ServicesModel.replaceHTTPCheckHealthcheckQuery,
      body: 'HttpCheck',
      response: {
        200: 'HttpCheck',
        202: 'HttpCheck',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HTTPCheck'],
        summary: 'Replace a HTTP Check',
        description:
          'Replaces a HTTP Check configuration by its index in the specified Healthcheck.',
        operationId: 'replaceHTTPCheckHealthcheck',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/healthchecks/:parent_name/http_checks/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createHTTPCheckHealthcheckParams,
      query: ServicesModel.createHTTPCheckHealthcheckQuery,
      body: 'HttpCheck',
      response: {
        201: 'HttpCheck',
        202: 'HttpCheck',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HTTPCheck'],
        summary: 'Add a new HTTP Check',
        description: 'Adds a new HTTP Check of the specified type in the specified Healthcheck.',
        operationId: 'createHTTPCheckHealthcheck',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/healthchecks/:parent_name/http_checks/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteHTTPCheckHealthcheckParams,
      query: ServicesModel.deleteHTTPCheckHealthcheckQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['HTTPCheck'],
        summary: 'Delete a HTTP Check',
        description:
          'Deletes a HTTP Check configuration by its index from the specified Healthcheck.',
        operationId: 'deleteHTTPCheckHealthcheck',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/healthchecks/:parent_name/tcp_checks',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllTCPCheckHealthcheckParams,
      query: ServicesModel.getAllTCPCheckHealthcheckQuery,
      response: { 200: 'TcpChecks', default: 'Error' },
      detail: {
        tags: ['TCPCheck'],
        summary: 'Return an array of all TCP Checks',
        description: 'Returns all TCP Checks that are configured in specified Healthcheck.',
        operationId: 'getAllTCPCheckHealthcheck',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/healthchecks/:parent_name/tcp_checks',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllTCPCheckHealthcheckParams,
      query: ServicesModel.replaceAllTCPCheckHealthcheckQuery,
      body: 'TcpChecks',
      response: { 200: 'TcpChecks', 202: 'TcpChecks', 400: 'Error', default: 'Error' },
      detail: {
        tags: ['TCPCheck'],
        summary: 'Replace a TCP Check list',
        description:
          'Replaces a whole list of TCP Checks with the list given in parameter for the specified Healthcheck.',
        operationId: 'replaceAllTCPCheckHealthcheck',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/healthchecks/:parent_name/tcp_checks/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getTCPCheckHealthcheckParams,
      query: ServicesModel.getTCPCheckHealthcheckQuery,
      response: { 200: 'TcpCheck', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['TCPCheck'],
        summary: 'Return one TCP Check',
        description:
          'Returns one TCP Check configuration by its index in the specified Healthcheck.',
        operationId: 'getTCPCheckHealthcheck',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/healthchecks/:parent_name/tcp_checks/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceTCPCheckHealthcheckParams,
      query: ServicesModel.replaceTCPCheckHealthcheckQuery,
      body: 'TcpCheck',
      response: { 200: 'TcpCheck', 202: 'TcpCheck', 400: 'Error', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['TCPCheck'],
        summary: 'Replace a TCP Check',
        description:
          'Replaces a TCP Check configuration by its index in the specified Healthcheck.',
        operationId: 'replaceTCPCheckHealthcheck',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/healthchecks/:parent_name/tcp_checks/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createTCPCheckHealthcheckParams,
      query: ServicesModel.createTCPCheckHealthcheckQuery,
      body: 'TcpCheck',
      response: { 201: 'TcpCheck', 202: 'TcpCheck', 400: 'Error', 409: 'Error', default: 'Error' },
      detail: {
        tags: ['TCPCheck'],
        summary: 'Add a new TCP Check',
        description: 'Adds a new TCP Check of the specified type in the specified Healthcheck.',
        operationId: 'createTCPCheckHealthcheck',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/healthchecks/:parent_name/tcp_checks/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteTCPCheckHealthcheckParams,
      query: ServicesModel.deleteTCPCheckHealthcheckQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['TCPCheck'],
        summary: 'Delete a TCP Check',
        description:
          'Deletes a TCP Check configuration by its index from the specified Healthcheck.',
        operationId: 'deleteTCPCheckHealthcheck',
      },
    },
  )
  .get('/services/haproxy/configuration/http_errors_sections', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.getHTTPErrorsSectionsQuery,
    response: { 200: 'HttpErrorsSections', default: 'Error' },
    detail: {
      tags: ['HTTPErrors'],
      summary: 'Return an array of HTTP errors sections',
      description: 'Returns an array of all configured HTTP errors sections.',
      operationId: 'getHTTPErrorsSections',
    },
  })
  .post('/services/haproxy/configuration/http_errors_sections', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.createHTTPErrorsSectionQuery,
    body: 'HttpErrorsSection',
    response: {
      201: 'HttpErrorsSection',
      202: 'HttpErrorsSection',
      400: 'Error',
      409: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['HTTPErrors'],
      summary: 'Add a HTTP errors section',
      description: 'Adds a new HTTP errors section to the configuration file.',
      operationId: 'createHTTPErrorsSection',
    },
  })
  .get('/services/haproxy/configuration/http_errors_sections/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getHTTPErrorsSectionParams,
    query: ServicesModel.getHTTPErrorsSectionQuery,
    response: { 200: 'HttpErrorsSection', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['HTTPErrors'],
      summary: 'Return a HTTP errors section',
      description: 'Returns one HTTP errors section configuration by its name.',
      operationId: 'getHTTPErrorsSection',
    },
  })
  .put(
    '/services/haproxy/configuration/http_errors_sections/:name',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceHTTPErrorsSectionParams,
      query: ServicesModel.replaceHTTPErrorsSectionQuery,
      body: 'HttpErrorsSection',
      response: {
        200: 'HttpErrorsSection',
        202: 'HttpErrorsSection',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['HTTPErrors'],
        summary: 'Replace a HTTP errors section',
        description: 'Replaces a HTTP errors section configuration by its name.',
        operationId: 'replaceHTTPErrorsSection',
      },
    },
  )
  .delete('/services/haproxy/configuration/http_errors_sections/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deleteHTTPErrorsSectionParams,
    query: ServicesModel.deleteHTTPErrorsSectionQuery,
    response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['HTTPErrors'],
      summary: 'Delete a HTTP errors section',
      description: 'Deletes a HTTP errors section from the configuration by its name.',
      operationId: 'deleteHTTPErrorsSection',
    },
  })
  .get('/services/haproxy/configuration/http_hardenings', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.getHTTPHardeningsQuery,
    response: { 200: 'HttpHardenings', default: 'Error' },
    detail: {
      tags: ['HTTPHardening'],
      summary: 'Return all the HTTP Hardening profiles',
      description: 'Returns an array of all the configured http_hardening sections in HAProxy',
      operationId: 'getHTTPHardenings',
    },
  })
  .post('/services/haproxy/configuration/http_hardenings', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.createHTTPHardeningQuery,
    body: 'HttpHardening',
    response: {
      201: 'HttpHardening',
      202: 'HttpHardening',
      400: 'Error',
      409: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['HTTPHardening'],
      summary: 'Add a new HTTP Hardening profile',
      description: 'Creates a new http_hardening section',
      operationId: 'createHTTPHardening',
    },
  })
  .get('/services/haproxy/configuration/http_hardenings/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getHTTPHardeningParams,
    query: ServicesModel.getHTTPHardeningQuery,
    response: { 200: 'HttpHardening', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['HTTPHardening'],
      summary: 'Return an HTTP Hardening profile',
      description: 'Find an http_hardening section by its name',
      operationId: 'getHTTPHardening',
    },
  })
  .put('/services/haproxy/configuration/http_hardenings/:name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.editHTTPHardeningParams,
    query: ServicesModel.editHTTPHardeningQuery,
    body: 'HttpHardening',
    response: {
      200: 'HttpHardening',
      202: 'HttpHardening',
      400: 'Error',
      404: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['HTTPHardening'],
      summary: 'Modify an HTTP Hardening profile',
      description: "Modifies an http_hardening's configuration by its name",
      operationId: 'editHTTPHardening',
    },
  })
  .delete('/services/haproxy/configuration/http_hardenings/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deleteHTTPHardeningParams,
    query: ServicesModel.deleteHTTPHardeningQuery,
    response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['HTTPHardening'],
      summary: 'Delete an HTTP Hardening profile',
      description: 'Deletes an http_hardening section from the configuration',
      operationId: 'deleteHTTPHardening',
    },
  })
  .get('/services/haproxy/configuration/log_forwards', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.getLogForwardsQuery,
    response: { 200: 'LogForwards', default: 'Error' },
    detail: {
      tags: ['LogForward'],
      summary: 'Return an array of log forwards',
      description: 'Returns an array of all configured log forwards.',
      operationId: 'getLogForwards',
    },
  })
  .post('/services/haproxy/configuration/log_forwards', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.createLogForwardQuery,
    body: 'LogForward',
    response: {
      201: 'LogForward',
      202: 'LogForward',
      400: 'Error',
      409: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['LogForward'],
      summary: 'Add a log forward',
      description: 'Adds a new log forward to the configuration file.',
      operationId: 'createLogForward',
    },
  })
  .get('/services/haproxy/configuration/log_forwards/:parent_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getLogForwardParams,
    query: ServicesModel.getLogForwardQuery,
    response: { 200: 'LogForward', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['LogForward'],
      summary: 'Return a log forward',
      description: 'Returns one log forward configuration by its name.',
      operationId: 'getLogForward',
    },
  })
  .put(
    '/services/haproxy/configuration/log_forwards/:parent_name',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceLogForwardParams,
      query: ServicesModel.replaceLogForwardQuery,
      body: 'LogForward',
      response: {
        200: 'LogForward',
        202: 'LogForward',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['LogForward'],
        summary: 'Replace a log forward',
        description: 'Replaces a log forward configuration by its name.',
        operationId: 'replaceLogForward',
      },
    },
  )
  .delete('/services/haproxy/configuration/log_forwards/:parent_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deleteLogForwardParams,
    query: ServicesModel.deleteLogForwardQuery,
    response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['LogForward'],
      summary: 'Delete a log forward',
      description: 'Deletes a log forward from the configuration by its name.',
      operationId: 'deleteLogForward',
    },
  })
  .get(
    '/services/haproxy/configuration/log_forwards/:parent_name/binds',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllBindLogForwardParams,
      query: ServicesModel.getAllBindLogForwardQuery,
      response: { 200: 'Binds', default: 'Error' },
      detail: {
        tags: ['Bind'],
        summary: 'Return an array of binds',
        description: 'Returns all binds that are configured in specified LogForward.',
        operationId: 'getAllBindLogForward',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/log_forwards/:parent_name/binds',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createBindLogForwardParams,
      query: ServicesModel.createBindLogForwardQuery,
      body: 'Bind',
      response: { 201: 'Bind', 202: 'Bind', 400: 'Error', 409: 'Error', default: 'Error' },
      detail: {
        tags: ['Bind'],
        summary: 'Add a new bind',
        description: 'Adds a new bind in the specified LogForward.',
        operationId: 'createBindLogForward',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/log_forwards/:parent_name/binds/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getBindLogForwardParams,
      query: ServicesModel.getBindLogForwardQuery,
      response: { 200: 'Bind', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['Bind'],
        summary: 'Return one bind',
        description: 'Returns one bind configuration by its name in the specified LogForward.',
        operationId: 'getBindLogForward',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/log_forwards/:parent_name/binds/:name',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceBindLogForwardParams,
      query: ServicesModel.replaceBindLogForwardQuery,
      body: 'Bind',
      response: { 200: 'Bind', 202: 'Bind', 400: 'Error', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['Bind'],
        summary: 'Replace a bind',
        description: 'Replaces a bind configuration by its name in the specified LogForward.',
        operationId: 'replaceBindLogForward',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/log_forwards/:parent_name/binds/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteBindLogForwardParams,
      query: ServicesModel.deleteBindLogForwardQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['Bind'],
        summary: 'Delete a bind',
        description: 'Deletes a bind configuration by its name from the specified LogForward.',
        operationId: 'deleteBindLogForward',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/log_forwards/:parent_name/dgram_binds',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getDgramBindsParams,
      query: ServicesModel.getDgramBindsQuery,
      response: { 200: 'DgramBinds', default: 'Error' },
      detail: {
        tags: ['DgramBind'],
        summary: 'Return an array of dgram binds',
        description: 'Returns all dgram binds that are configured in specified log forward.',
        operationId: 'getDgramBinds',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/log_forwards/:parent_name/dgram_binds',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createDgramBindParams,
      query: ServicesModel.createDgramBindQuery,
      body: 'DgramBind',
      response: {
        201: 'DgramBind',
        202: 'DgramBind',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['DgramBind'],
        summary: 'Add a new dgram bind',
        description: 'Adds a new dgram bind in the specified log forward.',
        operationId: 'createDgramBind',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/log_forwards/:parent_name/dgram_binds/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getDgramBindParams,
      query: ServicesModel.getDgramBindQuery,
      response: { 200: 'DgramBind', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['DgramBind'],
        summary: 'Return one dgram bind',
        description:
          'Returns one dgram bind configuration by its name in the specified log forward.',
        operationId: 'getDgramBind',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/log_forwards/:parent_name/dgram_binds/:name',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceDgramBindParams,
      query: ServicesModel.replaceDgramBindQuery,
      body: 'DgramBind',
      response: {
        200: 'DgramBind',
        202: 'DgramBind',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['DgramBind'],
        summary: 'Replace a dgram bind',
        description:
          'Replaces a dgram bind configuration by its name in the specified log forward.',
        operationId: 'replaceDgramBind',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/log_forwards/:parent_name/dgram_binds/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteDgramBindParams,
      query: ServicesModel.deleteDgramBindQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['DgramBind'],
        summary: 'Delete a dgram bind',
        description:
          'Deletes a dgram bind configuration by its name from the specified log forward.',
        operationId: 'deleteDgramBind',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/log_forwards/:parent_name/log_targets',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllLogTargetLogForwardParams,
      query: ServicesModel.getAllLogTargetLogForwardQuery,
      response: { 200: 'LogTargets', default: 'Error' },
      detail: {
        tags: ['LogTarget'],
        summary: 'Return an array of all Log Targets',
        description: 'Returns all Log Targets that are configured in specified LogForward.',
        operationId: 'getAllLogTargetLogForward',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/log_forwards/:parent_name/log_targets',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllLogTargetLogForwardParams,
      query: ServicesModel.replaceAllLogTargetLogForwardQuery,
      body: 'LogTargets',
      response: { 200: 'LogTargets', 202: 'LogTargets', 400: 'Error', default: 'Error' },
      detail: {
        tags: ['LogTarget'],
        summary: 'Replace a Log Target list',
        description:
          'Replaces a whole list of Log Targets with the list given in parameter for the specified LogForward.',
        operationId: 'replaceAllLogTargetLogForward',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/log_forwards/:parent_name/log_targets/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getLogTargetLogForwardParams,
      query: ServicesModel.getLogTargetLogForwardQuery,
      response: { 200: 'LogTarget', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['LogTarget'],
        summary: 'Return one Log Target',
        description:
          'Returns one Log Target configuration by its index in the specified LogForward.',
        operationId: 'getLogTargetLogForward',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/log_forwards/:parent_name/log_targets/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceLogTargetLogForwardParams,
      query: ServicesModel.replaceLogTargetLogForwardQuery,
      body: 'LogTarget',
      response: {
        200: 'LogTarget',
        202: 'LogTarget',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['LogTarget'],
        summary: 'Replace a Log Target',
        description:
          'Replaces a Log Target configuration by its index in the specified LogForward.',
        operationId: 'replaceLogTargetLogForward',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/log_forwards/:parent_name/log_targets/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createLogTargetLogForwardParams,
      query: ServicesModel.createLogTargetLogForwardQuery,
      body: 'LogTarget',
      response: {
        201: 'LogTarget',
        202: 'LogTarget',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['LogTarget'],
        summary: 'Add a new Log Target',
        description: 'Adds a new Log Target of the specified type in the specified LogForward.',
        operationId: 'createLogTargetLogForward',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/log_forwards/:parent_name/log_targets/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteLogTargetLogForwardParams,
      query: ServicesModel.deleteLogTargetLogForwardQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['LogTarget'],
        summary: 'Delete a Log Target',
        description:
          'Deletes a Log Target configuration by its index from the specified LogForward.',
        operationId: 'deleteLogTargetLogForward',
      },
    },
  )
  .get('/services/haproxy/configuration/log_profiles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.getLogProfilesQuery,
    response: { 200: 'LogProfiles', default: 'Error' },
    detail: {
      tags: ['LogProfile'],
      summary: 'Return an array of log profiles',
      description: 'Returns an array of all configured log profiles.',
      operationId: 'getLogProfiles',
    },
  })
  .post('/services/haproxy/configuration/log_profiles', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.createLogProfileQuery,
    body: 'LogProfile',
    response: {
      201: 'LogProfile',
      202: 'LogProfile',
      400: 'Error',
      409: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['LogProfile'],
      summary: 'Add a log profile',
      description: 'Adds a new log profile to the configuration file.',
      operationId: 'createLogProfile',
    },
  })
  .get('/services/haproxy/configuration/log_profiles/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getLogProfileParams,
    query: ServicesModel.getLogProfileQuery,
    response: { 200: 'LogProfile', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['LogProfile'],
      summary: 'Return a log profile',
      description: 'Returns one log profile configuration by its name.',
      operationId: 'getLogProfile',
    },
  })
  .put('/services/haproxy/configuration/log_profiles/:name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.editLogProfileParams,
    query: ServicesModel.editLogProfileQuery,
    body: 'LogProfile',
    response: {
      200: 'LogProfile',
      202: 'LogProfile',
      400: 'Error',
      404: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['LogProfile'],
      summary: 'Replace a log profile',
      description: 'Replaces a log profile configuration by its name.',
      operationId: 'editLogProfile',
    },
  })
  .delete('/services/haproxy/configuration/log_profiles/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deleteLogProfileParams,
    query: ServicesModel.deleteLogProfileQuery,
    response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['LogProfile'],
      summary: 'Delete a log profile',
      description: 'Deletes a log profile from the configuration by its name.',
      operationId: 'deleteLogProfile',
    },
  })
  .get('/services/haproxy/configuration/loggers_sections', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.getLoggersSectionsQuery,
    response: { 200: 'LoggersSections', default: 'Error' },
    detail: {
      tags: ['LoggersSection'],
      summary: 'Return an array of loggers sections',
      description: 'Returns an array of all configured loggers sections.',
      operationId: 'getLoggersSections',
    },
  })
  .post('/services/haproxy/configuration/loggers_sections', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.createLoggersSectionQuery,
    body: 'LoggersSection',
    response: {
      201: 'LoggersSection',
      202: 'LoggersSection',
      400: 'Error',
      409: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['LoggersSection'],
      summary: 'Add a loggers section',
      description: 'Adds a new loggers section to the configuration file.',
      operationId: 'createLoggersSection',
    },
  })
  .get('/services/haproxy/configuration/loggers_sections/:parent_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getLoggersSectionParams,
    query: ServicesModel.getLoggersSectionQuery,
    response: { 200: 'LoggersSection', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['LoggersSection'],
      summary: 'Return a loggers section',
      description: 'Returns one loggers section configuration by its name.',
      operationId: 'getLoggersSection',
    },
  })
  .put(
    '/services/haproxy/configuration/loggers_sections/:parent_name',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceLoggersSectionParams,
      query: ServicesModel.replaceLoggersSectionQuery,
      body: 'LoggersSection',
      response: {
        200: 'LoggersSection',
        202: 'LoggersSection',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['LoggersSection'],
        summary: 'Replace a loggers section',
        description: 'Replaces a loggers section configuration by its name.',
        operationId: 'replaceLoggersSection',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/loggers_sections/:parent_name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteLoggersSectionParams,
      query: ServicesModel.deleteLoggersSectionQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['LoggersSection'],
        summary: 'Delete a loggers section',
        description: 'Deletes a loggers section from the configuration by its name.',
        operationId: 'deleteLoggersSection',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/loggers_sections/:parent_name/log_targets',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllLogTargetLoggersSectionParams,
      query: ServicesModel.getAllLogTargetLoggersSectionQuery,
      response: { 200: 'LogTargets', default: 'Error' },
      detail: {
        tags: ['LogTarget'],
        summary: 'Return an array of all Log Targets',
        description: 'Returns all Log Targets that are configured in specified LoggersSection.',
        operationId: 'getAllLogTargetLoggersSection',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/loggers_sections/:parent_name/log_targets',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllLogTargetLoggersSectionParams,
      query: ServicesModel.replaceAllLogTargetLoggersSectionQuery,
      body: 'LogTargets',
      response: { 200: 'LogTargets', 202: 'LogTargets', 400: 'Error', default: 'Error' },
      detail: {
        tags: ['LogTarget'],
        summary: 'Replace a Log Target list',
        description:
          'Replaces a whole list of Log Targets with the list given in parameter for the specified LoggersSection.',
        operationId: 'replaceAllLogTargetLoggersSection',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/loggers_sections/:parent_name/log_targets/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getLogTargetLoggersSectionParams,
      query: ServicesModel.getLogTargetLoggersSectionQuery,
      response: { 200: 'LogTarget', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['LogTarget'],
        summary: 'Return one Log Target',
        description:
          'Returns one Log Target configuration by its index in the specified LoggersSection.',
        operationId: 'getLogTargetLoggersSection',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/loggers_sections/:parent_name/log_targets/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceLogTargetLoggersSectionParams,
      query: ServicesModel.replaceLogTargetLoggersSectionQuery,
      body: 'LogTarget',
      response: {
        200: 'LogTarget',
        202: 'LogTarget',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['LogTarget'],
        summary: 'Replace a Log Target',
        description:
          'Replaces a Log Target configuration by its index in the specified LoggersSection.',
        operationId: 'replaceLogTargetLoggersSection',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/loggers_sections/:parent_name/log_targets/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createLogTargetLoggersSectionParams,
      query: ServicesModel.createLogTargetLoggersSectionQuery,
      body: 'LogTarget',
      response: {
        201: 'LogTarget',
        202: 'LogTarget',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['LogTarget'],
        summary: 'Add a new Log Target',
        description: 'Adds a new Log Target of the specified type in the specified LoggersSection.',
        operationId: 'createLogTargetLoggersSection',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/loggers_sections/:parent_name/log_targets/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteLogTargetLoggersSectionParams,
      query: ServicesModel.deleteLogTargetLoggersSectionQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['LogTarget'],
        summary: 'Delete a Log Target',
        description:
          'Deletes a Log Target configuration by its index from the specified LoggersSection.',
        operationId: 'deleteLogTargetLoggersSection',
      },
    },
  )
  .get('/services/haproxy/configuration/mailer_entries', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.getMailerEntriesQuery,
    response: { 200: 'MailerEntries', default: 'Error' },
    detail: {
      tags: ['MailerEntry'],
      summary: 'Return an array of mailer entries',
      description:
        'Returns an array of all mailer entries belonging to the specified mailers section.',
      operationId: 'getMailerEntries',
    },
  })
  .post('/services/haproxy/configuration/mailer_entries', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.createMailerEntryQuery,
    body: 'MailerEntry',
    response: {
      201: 'MailerEntry',
      202: 'MailerEntry',
      400: 'Error',
      409: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['MailerEntry'],
      summary: 'Add a mailer entry',
      description: 'Adds a new mailer entry to the specified mailers section.',
      operationId: 'createMailerEntry',
    },
  })
  .get('/services/haproxy/configuration/mailer_entries/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getMailerEntryParams,
    query: ServicesModel.getMailerEntryQuery,
    response: { 200: 'MailerEntry', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['MailerEntry'],
      summary: 'Return a mailer entry',
      description: 'Returns one mailer entry from the specified mailers section by name.',
      operationId: 'getMailerEntry',
    },
  })
  .put('/services/haproxy/configuration/mailer_entries/:name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.replaceMailerEntryParams,
    query: ServicesModel.replaceMailerEntryQuery,
    body: 'MailerEntry',
    response: {
      200: 'MailerEntry',
      202: 'MailerEntry',
      400: 'Error',
      404: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['MailerEntry'],
      summary: 'Replace a mailer entry',
      description: 'Replaces a mailer entry in the specified mailers section by name.',
      operationId: 'replaceMailerEntry',
    },
  })
  .delete('/services/haproxy/configuration/mailer_entries/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deleteMailerEntryParams,
    query: ServicesModel.deleteMailerEntryQuery,
    response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['MailerEntry'],
      summary: 'Delete a mailer entry',
      description: 'Deletes a mailer entry from the specified mailers section by name.',
      operationId: 'deleteMailerEntry',
    },
  })
  .get('/services/haproxy/configuration/mailers_section', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.getMailersSectionsQuery,
    response: { 200: 'MailersSections', default: 'Error' },
    detail: {
      tags: ['Mailers'],
      summary: 'Return an array of mailers sections',
      description: 'Returns an array of all configured mailers sections.',
      operationId: 'getMailersSections',
    },
  })
  .post('/services/haproxy/configuration/mailers_section', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.createMailersSectionQuery,
    body: 'MailersSection',
    response: {
      201: 'MailersSection',
      202: 'MailersSection',
      400: 'Error',
      409: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Mailers'],
      summary: 'Add a mailers section',
      description: 'Adds a new mailers section to the configuration file.',
      operationId: 'createMailersSection',
    },
  })
  .get('/services/haproxy/configuration/mailers_section/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getMailersSectionParams,
    query: ServicesModel.getMailersSectionQuery,
    response: { 200: 'MailersSection', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Mailers'],
      summary: 'Return a mailers section',
      description: 'Returns one mailers section configuration by its name.',
      operationId: 'getMailersSection',
    },
  })
  .put('/services/haproxy/configuration/mailers_section/:name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.editMailersSectionParams,
    query: ServicesModel.editMailersSectionQuery,
    body: 'MailersSection',
    response: {
      200: 'MailersSection',
      202: 'MailersSection',
      400: 'Error',
      404: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Mailers'],
      summary: 'Replace a mailers section',
      description: 'Replaces a mailers section configuration by its name.',
      operationId: 'editMailersSection',
    },
  })
  .delete('/services/haproxy/configuration/mailers_section/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deleteMailersSectionParams,
    query: ServicesModel.deleteMailersSectionQuery,
    response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Mailers'],
      summary: 'Delete a mailers section',
      description: 'Deletes a mailers section from the configuration by its name.',
      operationId: 'deleteMailersSection',
    },
  })
  .get('/services/haproxy/configuration/nameservers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.getNameserversQuery,
    response: { 200: 'Nameservers', default: 'Error' },
    detail: {
      tags: ['Nameserver'],
      summary: 'Return an array of nameservers',
      description: 'Returns an array of all nameservers belonging to the specified resolver.',
      operationId: 'getNameservers',
    },
  })
  .post('/services/haproxy/configuration/nameservers', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.createNameserverQuery,
    body: 'Nameserver',
    response: {
      201: 'Nameserver',
      202: 'Nameserver',
      400: 'Error',
      409: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Nameserver'],
      summary: 'Add a nameserver',
      description: 'Adds a new nameserver to the specified resolver.',
      operationId: 'createNameserver',
    },
  })
  .get('/services/haproxy/configuration/nameservers/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getNameserverParams,
    query: ServicesModel.getNameserverQuery,
    response: { 200: 'Nameserver', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Nameserver'],
      summary: 'Return a nameserver',
      description: 'Returns one nameserver from the specified resolver by name.',
      operationId: 'getNameserver',
    },
  })
  .put('/services/haproxy/configuration/nameservers/:name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.replaceNameserverParams,
    query: ServicesModel.replaceNameserverQuery,
    body: 'Nameserver',
    response: {
      200: 'Nameserver',
      202: 'Nameserver',
      400: 'Error',
      404: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Nameserver'],
      summary: 'Replace a nameserver',
      description: 'Replaces a nameserver in the specified resolver by name.',
      operationId: 'replaceNameserver',
    },
  })
  .delete('/services/haproxy/configuration/nameservers/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deleteNameserverParams,
    query: ServicesModel.deleteNameserverQuery,
    response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Nameserver'],
      summary: 'Delete a nameserver',
      description: 'Deletes a nameserver from the specified resolver by name.',
      operationId: 'deleteNameserver',
    },
  })
  .get('/services/haproxy/configuration/peer_entries', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.getPeerEntriesQuery,
    response: { 200: 'PeerEntries', default: 'Error' },
    detail: {
      tags: ['PeerEntry'],
      summary: 'Return an array of peer entries',
      description: 'Returns an array of all peer entries belonging to the specified peer section.',
      operationId: 'getPeerEntries',
    },
  })
  .post('/services/haproxy/configuration/peer_entries', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.createPeerEntryQuery,
    body: 'PeerEntry',
    response: { 201: 'PeerEntry', 202: 'PeerEntry', 400: 'Error', 409: 'Error', default: 'Error' },
    detail: {
      tags: ['PeerEntry'],
      summary: 'Add a peer entry',
      description: 'Adds a new peer entry to the specified peer section.',
      operationId: 'createPeerEntry',
    },
  })
  .get('/services/haproxy/configuration/peer_entries/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getPeerEntryParams,
    query: ServicesModel.getPeerEntryQuery,
    response: { 200: 'PeerEntry', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['PeerEntry'],
      summary: 'Return a peer entry',
      description: 'Returns one peer entry from the specified peer section by name.',
      operationId: 'getPeerEntry',
    },
  })
  .put('/services/haproxy/configuration/peer_entries/:name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.replacePeerEntryParams,
    query: ServicesModel.replacePeerEntryQuery,
    body: 'PeerEntry',
    response: { 200: 'PeerEntry', 202: 'PeerEntry', 400: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['PeerEntry'],
      summary: 'Replace a peer entry',
      description: 'Replaces a peer entry in the specified peer section by name.',
      operationId: 'replacePeerEntry',
    },
  })
  .delete('/services/haproxy/configuration/peer_entries/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deletePeerEntryParams,
    query: ServicesModel.deletePeerEntryQuery,
    response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['PeerEntry'],
      summary: 'Delete a peer entry',
      description: 'Deletes a peer entry from the specified peer section by name.',
      operationId: 'deletePeerEntry',
    },
  })
  .get('/services/haproxy/configuration/peer_section', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.getPeerSectionsQuery,
    response: { 200: 'PeerSections', default: 'Error' },
    detail: {
      tags: ['Peer'],
      summary: 'Return an array of peer sections',
      description: 'Returns an array of all configured peer sections.',
      operationId: 'getPeerSections',
    },
  })
  .post('/services/haproxy/configuration/peer_section', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.createPeerQuery,
    body: 'PeerSection',
    response: {
      201: 'PeerSection',
      202: 'PeerSection',
      400: 'Error',
      409: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Peer'],
      summary: 'Add a peer section',
      description: 'Adds a new peer section to the configuration file.',
      operationId: 'createPeer',
    },
  })
  .get('/services/haproxy/configuration/peer_section/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getPeerSectionParams,
    query: ServicesModel.getPeerSectionQuery,
    response: { 200: 'PeerSection', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Peer'],
      summary: 'Return a peer section',
      description: 'Returns one peer section configuration by its name.',
      operationId: 'getPeerSection',
    },
  })
  .delete('/services/haproxy/configuration/peer_section/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deletePeerParams,
    query: ServicesModel.deletePeerQuery,
    response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Peer'],
      summary: 'Delete a peer section',
      description: 'Deletes a peer section from the configuration by its name.',
      operationId: 'deletePeer',
    },
  })
  .get('/services/haproxy/configuration/peers/:parent_name/binds', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getAllBindPeerParams,
    query: ServicesModel.getAllBindPeerQuery,
    response: { 200: 'Binds', default: 'Error' },
    detail: {
      tags: ['Bind'],
      summary: 'Return an array of binds',
      description: 'Returns all binds that are configured in specified Peer.',
      operationId: 'getAllBindPeer',
    },
  })
  .post(
    '/services/haproxy/configuration/peers/:parent_name/binds',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createBindPeerParams,
      query: ServicesModel.createBindPeerQuery,
      body: 'Bind',
      response: { 201: 'Bind', 202: 'Bind', 400: 'Error', 409: 'Error', default: 'Error' },
      detail: {
        tags: ['Bind'],
        summary: 'Add a new bind',
        description: 'Adds a new bind in the specified Peer.',
        operationId: 'createBindPeer',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/peers/:parent_name/binds/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getBindPeerParams,
      query: ServicesModel.getBindPeerQuery,
      response: { 200: 'Bind', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['Bind'],
        summary: 'Return one bind',
        description: 'Returns one bind configuration by its name in the specified Peer.',
        operationId: 'getBindPeer',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/peers/:parent_name/binds/:name',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceBindPeerParams,
      query: ServicesModel.replaceBindPeerQuery,
      body: 'Bind',
      response: { 200: 'Bind', 202: 'Bind', 400: 'Error', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['Bind'],
        summary: 'Replace a bind',
        description: 'Replaces a bind configuration by its name in the specified Peer.',
        operationId: 'replaceBindPeer',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/peers/:parent_name/binds/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteBindPeerParams,
      query: ServicesModel.deleteBindPeerQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['Bind'],
        summary: 'Delete a bind',
        description: 'Deletes a bind configuration by its name from the specified Peer.',
        operationId: 'deleteBindPeer',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/peers/:parent_name/log_targets',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllLogTargetPeerParams,
      query: ServicesModel.getAllLogTargetPeerQuery,
      response: { 200: 'LogTargets', default: 'Error' },
      detail: {
        tags: ['LogTarget'],
        summary: 'Return an array of all Log Targets',
        description: 'Returns all Log Targets that are configured in specified Peer.',
        operationId: 'getAllLogTargetPeer',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/peers/:parent_name/log_targets',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceAllLogTargetPeerParams,
      query: ServicesModel.replaceAllLogTargetPeerQuery,
      body: 'LogTargets',
      response: { 200: 'LogTargets', 202: 'LogTargets', 400: 'Error', default: 'Error' },
      detail: {
        tags: ['LogTarget'],
        summary: 'Replace a Log Target list',
        description:
          'Replaces a whole list of Log Targets with the list given in parameter for the specified Peer.',
        operationId: 'replaceAllLogTargetPeer',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/peers/:parent_name/log_targets/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getLogTargetPeerParams,
      query: ServicesModel.getLogTargetPeerQuery,
      response: { 200: 'LogTarget', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['LogTarget'],
        summary: 'Return one Log Target',
        description: 'Returns one Log Target configuration by its index in the specified Peer.',
        operationId: 'getLogTargetPeer',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/peers/:parent_name/log_targets/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceLogTargetPeerParams,
      query: ServicesModel.replaceLogTargetPeerQuery,
      body: 'LogTarget',
      response: {
        200: 'LogTarget',
        202: 'LogTarget',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['LogTarget'],
        summary: 'Replace a Log Target',
        description: 'Replaces a Log Target configuration by its index in the specified Peer.',
        operationId: 'replaceLogTargetPeer',
      },
    },
  )
  .post(
    '/services/haproxy/configuration/peers/:parent_name/log_targets/:index',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createLogTargetPeerParams,
      query: ServicesModel.createLogTargetPeerQuery,
      body: 'LogTarget',
      response: {
        201: 'LogTarget',
        202: 'LogTarget',
        400: 'Error',
        409: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['LogTarget'],
        summary: 'Add a new Log Target',
        description: 'Adds a new Log Target of the specified type in the specified Peer.',
        operationId: 'createLogTargetPeer',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/peers/:parent_name/log_targets/:index',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteLogTargetPeerParams,
      query: ServicesModel.deleteLogTargetPeerQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['LogTarget'],
        summary: 'Delete a Log Target',
        description: 'Deletes a Log Target configuration by its index from the specified Peer.',
        operationId: 'deleteLogTargetPeer',
      },
    },
  )
  .get('/services/haproxy/configuration/peers/:parent_name/servers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getAllServerPeerParams,
    query: ServicesModel.getAllServerPeerQuery,
    response: { 200: 'Servers', default: 'Error' },
    detail: {
      tags: ['Server'],
      summary: 'Return an array of servers',
      description: 'Returns all servers that are configured in specified Peer.',
      operationId: 'getAllServerPeer',
    },
  })
  .post(
    '/services/haproxy/configuration/peers/:parent_name/servers',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createServerPeerParams,
      query: ServicesModel.createServerPeerQuery,
      body: 'Server',
      response: { 201: 'Server', 202: 'Server', 400: 'Error', 409: 'Error', default: 'Error' },
      detail: {
        tags: ['Server'],
        summary: 'Add a new server',
        description: 'Adds a new server in the specified Peer.',
        operationId: 'createServerPeer',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/peers/:parent_name/servers/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getServerPeerParams,
      query: ServicesModel.getServerPeerQuery,
      response: { 200: 'Server', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['Server'],
        summary: 'Return one server',
        description: 'Returns one server configuration by its name in the specified Peer.',
        operationId: 'getServerPeer',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/peers/:parent_name/servers/:name',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceServerPeerParams,
      query: ServicesModel.replaceServerPeerQuery,
      body: 'Server',
      response: { 200: 'Server', 202: 'Server', 400: 'Error', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['Server'],
        summary: 'Replace a server',
        description: 'Replaces a server configuration by its name in the specified Peer.',
        operationId: 'replaceServerPeer',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/peers/:parent_name/servers/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteServerPeerParams,
      query: ServicesModel.deleteServerPeerQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['Server'],
        summary: 'Delete a server',
        description: 'Deletes a server configuration by its name from the specified Peer.',
        operationId: 'deleteServerPeer',
      },
    },
  )
  .get('/services/haproxy/configuration/peers/:parent_name/tables', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getTablesParams,
    query: ServicesModel.getTablesQuery,
    response: { 200: 'Tables', default: 'Error' },
    detail: {
      tags: ['Table'],
      summary: 'Return an array of tables',
      description: 'Returns all tables that are configured in specified peers section.',
      operationId: 'getTables',
    },
  })
  .post(
    '/services/haproxy/configuration/peers/:parent_name/tables',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createTableParams,
      query: ServicesModel.createTableQuery,
      body: 'Table',
      response: { 201: 'Table', 202: 'Table', 400: 'Error', 409: 'Error', default: 'Error' },
      detail: {
        tags: ['Table'],
        summary: 'Add a new table',
        description: 'Adds a new table in the specified peers section.',
        operationId: 'createTable',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/peers/:parent_name/tables/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getTableParams,
      query: ServicesModel.getTableQuery,
      response: { 200: 'Table', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['Table'],
        summary: 'Return one table',
        description: 'Returns one table configuration by its name in the specified peers section.',
        operationId: 'getTable',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/peers/:parent_name/tables/:name',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceTableParams,
      query: ServicesModel.replaceTableQuery,
      body: 'Table',
      response: { 200: 'Table', 202: 'Table', 400: 'Error', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['Table'],
        summary: 'Replace a table',
        description: 'Replaces a table configuration by its name in the specified peers section.',
        operationId: 'replaceTable',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/peers/:parent_name/tables/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteTableParams,
      query: ServicesModel.deleteTableQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['Table'],
        summary: 'Delete a table',
        description: 'Deletes a table configuration by its name from the specified peers section.',
        operationId: 'deleteTable',
      },
    },
  )
  .get('/services/haproxy/configuration/raw', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.getHAProxyConfigurationQuery,
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Configuration'],
      summary: 'Return HAProxy configuration as a plain text',
      description: 'Returns HAProxy configuration file in plain text format.',
      operationId: 'getHAProxyConfiguration',
    },
  })
  .post('/services/haproxy/configuration/raw', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.postHAProxyConfigurationQuery,
    headers: ServicesModel.postHAProxyConfigurationHeaders,
    response: { 201: t.Void(), 202: t.Void(), 400: 'Error', default: 'Error' },
    detail: {
      tags: ['Configuration'],
      summary: 'Push new haproxy configuration',
      description: 'Push a new haproxy configuration file in plain text format.',
      operationId: 'postHAProxyConfiguration',
    },
  })
  .get('/services/haproxy/configuration/resolvers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.getResolversQuery,
    response: { 200: 'Resolvers', default: 'Error' },
    detail: {
      tags: ['Resolver'],
      summary: 'Return an array of resolvers',
      description: 'Returns an array of all configured resolvers.',
      operationId: 'getResolvers',
    },
  })
  .post('/services/haproxy/configuration/resolvers', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.createResolverQuery,
    body: 'Resolver',
    response: { 201: 'Resolver', 202: 'Resolver', 400: 'Error', 409: 'Error', default: 'Error' },
    detail: {
      tags: ['Resolver'],
      summary: 'Add a resolver',
      description: 'Adds a new resolver to the configuration file.',
      operationId: 'createResolver',
    },
  })
  .get('/services/haproxy/configuration/resolvers/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getResolverParams,
    query: ServicesModel.getResolverQuery,
    response: { 200: 'Resolver', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Resolver'],
      summary: 'Return a resolver',
      description: 'Returns one resolver configuration by its name.',
      operationId: 'getResolver',
    },
  })
  .put('/services/haproxy/configuration/resolvers/:name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.replaceResolverParams,
    query: ServicesModel.replaceResolverQuery,
    body: 'Resolver',
    response: { 200: 'Resolver', 202: 'Resolver', 400: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Resolver'],
      summary: 'Replace a resolver',
      description: 'Replaces a resolver configuration by its name.',
      operationId: 'replaceResolver',
    },
  })
  .delete('/services/haproxy/configuration/resolvers/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deleteResolverParams,
    query: ServicesModel.deleteResolverQuery,
    response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Resolver'],
      summary: 'Delete a resolver',
      description: 'Deletes a resolver from the configuration by its name.',
      operationId: 'deleteResolver',
    },
  })
  .get('/services/haproxy/configuration/rings', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.getRingsQuery,
    response: { 200: 'Rings', default: 'Error' },
    detail: {
      tags: ['Ring'],
      summary: 'Return an array of rings',
      description: 'Returns an array of all configured rings.',
      operationId: 'getRings',
    },
  })
  .post('/services/haproxy/configuration/rings', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.createRingQuery,
    body: 'Ring',
    response: { 201: 'Ring', 202: 'Ring', 400: 'Error', 409: 'Error', default: 'Error' },
    detail: {
      tags: ['Ring'],
      summary: 'Add a ring',
      description: 'Adds a new ring to the configuration file.',
      operationId: 'createRing',
    },
  })
  .get('/services/haproxy/configuration/rings/:parent_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getRingParams,
    query: ServicesModel.getRingQuery,
    response: { 200: 'Ring', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Ring'],
      summary: 'Return a ring',
      description: 'Returns one ring configuration by its name.',
      operationId: 'getRing',
    },
  })
  .put('/services/haproxy/configuration/rings/:parent_name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.replaceRingParams,
    query: ServicesModel.replaceRingQuery,
    body: 'Ring',
    response: { 200: 'Ring', 202: 'Ring', 400: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Ring'],
      summary: 'Replace a ring',
      description: 'Replaces a ring configuration by its name.',
      operationId: 'replaceRing',
    },
  })
  .delete('/services/haproxy/configuration/rings/:parent_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deleteRingParams,
    query: ServicesModel.deleteRingQuery,
    response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Ring'],
      summary: 'Delete a ring',
      description: 'Deletes a ring from the configuration by its name.',
      operationId: 'deleteRing',
    },
  })
  .get('/services/haproxy/configuration/rings/:parent_name/servers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getAllServerRingParams,
    query: ServicesModel.getAllServerRingQuery,
    response: { 200: 'Servers', default: 'Error' },
    detail: {
      tags: ['Server'],
      summary: 'Return an array of servers',
      description: 'Returns all servers that are configured in specified Ring.',
      operationId: 'getAllServerRing',
    },
  })
  .post(
    '/services/haproxy/configuration/rings/:parent_name/servers',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createServerRingParams,
      query: ServicesModel.createServerRingQuery,
      body: 'Server',
      response: { 201: 'Server', 202: 'Server', 400: 'Error', 409: 'Error', default: 'Error' },
      detail: {
        tags: ['Server'],
        summary: 'Add a new server',
        description: 'Adds a new server in the specified Ring.',
        operationId: 'createServerRing',
      },
    },
  )
  .get(
    '/services/haproxy/configuration/rings/:parent_name/servers/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getServerRingParams,
      query: ServicesModel.getServerRingQuery,
      response: { 200: 'Server', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['Server'],
        summary: 'Return one server',
        description: 'Returns one server configuration by its name in the specified Ring.',
        operationId: 'getServerRing',
      },
    },
  )
  .put(
    '/services/haproxy/configuration/rings/:parent_name/servers/:name',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceServerRingParams,
      query: ServicesModel.replaceServerRingQuery,
      body: 'Server',
      response: { 200: 'Server', 202: 'Server', 400: 'Error', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['Server'],
        summary: 'Replace a server',
        description: 'Replaces a server configuration by its name in the specified Ring.',
        operationId: 'replaceServerRing',
      },
    },
  )
  .delete(
    '/services/haproxy/configuration/rings/:parent_name/servers/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteServerRingParams,
      query: ServicesModel.deleteServerRingQuery,
      response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['Server'],
        summary: 'Delete a server',
        description: 'Deletes a server configuration by its name from the specified Ring.',
        operationId: 'deleteServerRing',
      },
    },
  )
  .get('/services/haproxy/configuration/traces', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.getTracesQuery,
    response: { 200: 'Traces', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Traces'],
      summary: 'Return the traces configuration',
      description: 'Return the traces section contents.',
      operationId: 'getTraces',
    },
  })
  .put('/services/haproxy/configuration/traces', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.replaceTracesQuery,
    body: 'Traces',
    response: { 200: 'Traces', 202: 'Traces', 400: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Traces'],
      summary: 'Replace the traces configuration',
      description: 'Replace the traces section contents',
      operationId: 'replaceTraces',
    },
  })
  .post('/services/haproxy/configuration/traces', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.createTracesQuery,
    body: 'Traces',
    response: { 201: 'Traces', 202: 'Traces', 400: 'Error', 409: 'Error', default: 'Error' },
    detail: {
      tags: ['Traces'],
      summary: 'Add a traces configuration',
      description: 'Create the traces section.',
      operationId: 'createTraces',
    },
  })
  .delete('/services/haproxy/configuration/traces', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.deleteTracesQuery,
    response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Traces'],
      summary: 'Delete the traces configuration',
      description: 'Delete the whole traces section.',
      operationId: 'deleteTraces',
    },
  })
  .post('/services/haproxy/configuration/traces/entries', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.createTraceEntryQuery,
    body: 'TraceEntry',
    response: {
      201: 'TraceEntry',
      202: 'TraceEntry',
      400: 'Error',
      409: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Traces'],
      summary: 'Add a new trace entry',
      description:
        'Adds a new trace entry into the traces section. The traces section will be created if needed.',
      operationId: 'createTraceEntry',
    },
  })
  .delete('/services/haproxy/configuration/traces/entries', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.deleteTraceEntryQuery,
    body: 'TraceEntry',
    response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Traces'],
      summary: 'Delete a trace entry',
      description: 'Deletes a trace entry from the traces section.',
      operationId: 'deleteTraceEntry',
    },
  })
  .get('/services/haproxy/configuration/userlists', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.getUserlistsQuery,
    response: { 200: 'Userlists', default: 'Error' },
    detail: {
      tags: ['Userlist'],
      summary: 'Return an array of userlists',
      description: 'Returns an array of all configured userlists.',
      operationId: 'getUserlists',
    },
  })
  .post('/services/haproxy/configuration/userlists', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.createUserlistQuery,
    body: 'Userlist',
    response: { 201: 'Userlist', 202: 'Userlist', 400: 'Error', 409: 'Error', default: 'Error' },
    detail: {
      tags: ['Userlist'],
      summary: 'Add a userlist',
      description: 'Adds a new userlist to the configuration file.',
      operationId: 'createUserlist',
    },
  })
  .get('/services/haproxy/configuration/userlists/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getUserlistParams,
    query: ServicesModel.getUserlistQuery,
    response: { 200: 'Userlist', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Userlist'],
      summary: 'Return a userlist',
      description: 'Returns one userlist configuration by its name.',
      operationId: 'getUserlist',
    },
  })
  .delete('/services/haproxy/configuration/userlists/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deleteUserlistParams,
    query: ServicesModel.deleteUserlistQuery,
    response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Userlist'],
      summary: 'Delete a userlist',
      description: 'Deletes a userlist from the configuration by its name.',
      operationId: 'deleteUserlist',
    },
  })
  .get('/services/haproxy/configuration/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.getUsersQuery,
    response: { 200: 'Users', default: 'Error' },
    detail: {
      tags: ['User'],
      summary: 'Return an array of users',
      description: 'Returns an array of all users belonging to the specified userlist.',
      operationId: 'getUsers',
    },
  })
  .post('/services/haproxy/configuration/users', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.createUserQuery,
    body: 'User',
    response: { 201: 'User', 202: 'User', 400: 'Error', 409: 'Error', default: 'Error' },
    detail: {
      tags: ['User'],
      summary: 'Add a user',
      description: 'Adds a new user to the specified userlist.',
      operationId: 'createUser',
    },
  })
  .get('/services/haproxy/configuration/users/:username', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getUserParams,
    query: ServicesModel.getUserQuery,
    response: { 200: 'User', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['User'],
      summary: 'Return a user',
      description: 'Returns one user from the specified userlist by username.',
      operationId: 'getUser',
    },
  })
  .put('/services/haproxy/configuration/users/:username', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.replaceUserParams,
    query: ServicesModel.replaceUserQuery,
    body: 'User',
    response: { 200: 'User', 202: 'User', 400: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['User'],
      summary: 'Replace a user',
      description: 'Replaces a user in the specified userlist by username.',
      operationId: 'replaceUser',
    },
  })
  .delete('/services/haproxy/configuration/users/:username', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deleteUserParams,
    query: ServicesModel.deleteUserQuery,
    response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['User'],
      summary: 'Delete a user',
      description: 'Deletes a user from the specified userlist by username.',
      operationId: 'deleteUser',
    },
  })
  .get('/services/haproxy/configuration/version', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.getConfigurationVersionQuery,
    response: {
      200: ServicesModel.getConfigurationVersionResponse200,
      404: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Configuration'],
      summary: 'Return HAProxy configuration version',
      description: 'Returns the current HAProxy configuration file version.',
      operationId: 'getConfigurationVersion',
    },
  })
  .get('/services/haproxy/reloads', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Reloads', default: 'Error' },
    detail: {
      tags: ['Reloads'],
      summary: 'Return list of HAProxy Reloads.',
      description: 'Returns a list of HAProxy reloads.',
      operationId: 'getReloads',
    },
  })
  .get('/services/haproxy/reloads/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getReloadParams,
    response: { 200: 'Reload', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Reloads'],
      summary: 'Return one HAProxy reload status',
      description: 'Returns one HAProxy reload status.',
      operationId: 'getReload',
    },
  })
  .get('/services/haproxy/runtime', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Endpoints', default: 'Error' },
    detail: {
      tags: ['Discovery'],
      summary: 'Return list of HAProxy advanced runtime endpoints',
      description:
        'Returns a list of endpoints to be used for advanced runtime settings of HAProxy objects.',
      operationId: 'getRuntimeEndpoints',
    },
  })
  .get('/services/haproxy/runtime/acls', () => { throw new Error('Not implemented') }, {
    response: { 200: 'AclFiles', default: 'Error' },
    detail: {
      tags: ['ACL Runtime'],
      summary: 'Return an array of all ACL files',
      description: 'Returns all ACL files using the runtime socket.',
      operationId: 'getAllRuntimeAclFiles',
    },
  })
  .get('/services/haproxy/runtime/acls/:parent_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getRuntimeAclFileParams,
    response: { 200: 'AclFile', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['ACL Runtime'],
      summary: 'Return an ACL file',
      description: 'Returns an ACL file by id using the runtime socket.',
      operationId: 'getRuntimeAclFile',
    },
  })
  .get('/services/haproxy/runtime/acls/:parent_name/entries', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getAllRuntimeAclFileEntriesParams,
    response: { 200: 'AclFilesEntries', 400: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['ACL Runtime'],
      summary: 'Return ACL entries',
      description: 'Returns an ACL runtime setting using the runtime socket.',
      operationId: 'getAllRuntimeAclFileEntries',
    },
  })
  .put('/services/haproxy/runtime/acls/:parent_name/entries', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.addPayloadRuntimeACLParams,
    body: 'AclFilesEntries',
    response: { 201: 'AclFilesEntries', 400: 'Error', default: 'Error' },
    detail: {
      tags: ['ACL Runtime'],
      summary: 'Add a new ACL payload',
      description: 'Adds a new ACL payload.',
      operationId: 'addPayloadRuntimeACL',
    },
  })
  .post('/services/haproxy/runtime/acls/:parent_name/entries', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.createRuntimeAclFileEntryParams,
    body: 'AclFileEntry',
    response: { 201: 'AclFileEntry', 400: 'Error', 409: 'Error', default: 'Error' },
    detail: {
      tags: ['ACL Runtime'],
      summary: 'Add entry to an ACL file',
      description: 'Adds an entry into the ACL file using the runtime socket.',
      operationId: 'createRuntimeAclFileEntry',
    },
  })
  .get('/services/haproxy/runtime/acls/:parent_name/entries/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getRuntimeAclFileEntryParams,
    response: { 200: 'AclFileEntry', 400: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['ACL Runtime'],
      summary: 'Return an ACL entry',
      description: 'Returns the ACL entry by its ID using the runtime socket.',
      operationId: 'getRuntimeAclFileEntry',
    },
  })
  .delete('/services/haproxy/runtime/acls/:parent_name/entries/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deleteRuntimeAclFileEntryParams,
    response: { 204: t.Void(), 400: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['ACL Runtime'],
      summary: 'Delete an ACL entry',
      description: 'Deletes the entry from the ACL by its value using the runtime socket.',
      operationId: 'deleteRuntimeAclFileEntry',
    },
  })
  .get('/services/haproxy/runtime/acme', () => { throw new Error('Not implemented') }, {
    response: { 200: 'AcmeStatus', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['AcmeRuntime'],
      summary: 'ACME Status',
      description: 'Returns the status of each managed ACME certificate.',
      operationId: 'getAcmeStatus',
    },
  })
  .put('/services/haproxy/runtime/acme', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.renewAcmeCertificateQuery,
    response: { 200: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['AcmeRuntime'],
      summary: 'Renew ACME certificate',
      description: 'Force renewal of an ACME certificate.',
      operationId: 'renewAcmeCertificate',
    },
  })
  .get('/services/haproxy/runtime/backends/:parent_name/servers', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getAllRuntimeServerParams,
    response: { 200: 'RuntimeServers', default: 'Error' },
    detail: {
      tags: ['Server'],
      summary: "Return an array of runtime servers' settings",
      description: "Returns an array of all servers' runtime settings.",
      operationId: 'getAllRuntimeServer',
    },
  })
  .post('/services/haproxy/runtime/backends/:parent_name/servers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.addRuntimeServerParams,
    body: 'RuntimeAddServer',
    response: {
      201: 'RuntimeAddServer',
      400: 'Error',
      404: 'Error',
      409: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Server'],
      summary: 'Adds a new server to a backend',
      description: 'Adds a new server to the specified backend',
      operationId: 'addRuntimeServer',
    },
  })
  .get('/services/haproxy/runtime/backends/:parent_name/servers/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getRuntimeServerParams,
    response: { 200: 'RuntimeServer', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Server'],
      summary: 'Return one server runtime settings',
      description: "Returns one server runtime settings by it's name in the specified backend.",
      operationId: 'getRuntimeServer',
    },
  })
  .put('/services/haproxy/runtime/backends/:parent_name/servers/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.replaceRuntimeServerParams,
    body: 'RuntimeServer',
    response: { 200: 'RuntimeServer', 400: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Server'],
      summary: 'Replace server transient settings',
      description: "Replaces a server transient settings by it's name in the specified backend.",
      operationId: 'replaceRuntimeServer',
    },
  })
  .delete('/services/haproxy/runtime/backends/:parent_name/servers/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deleteRuntimeServerParams,
    response: { 204: t.Void(), 400: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Server'],
      summary: 'Deletes a server from a backend',
      description: 'Deletes a server from the specified backend',
      operationId: 'deleteRuntimeServer',
    },
  })
  .get('/services/haproxy/runtime/info', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ProcessInfo', default: 'Error' },
    detail: {
      tags: ['Information'],
      summary: 'Return HAProxy process information',
      description: 'Return HAProxy process information',
      operationId: 'getHaproxyProcessInfo',
    },
  })
  .get('/services/haproxy/runtime/maps', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.getAllRuntimeMapFilesQuery,
    response: { 200: 'Maps', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Maps'],
      summary: 'Return runtime map files',
      description: 'Returns runtime map files.',
      operationId: 'getAllRuntimeMapFiles',
    },
  })
  .get('/services/haproxy/runtime/maps/:parent_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getOneRuntimeMapParams,
    response: { 200: 'Map', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Maps'],
      summary: 'Return one runtime map file',
      description: 'Returns one runtime map file.',
      operationId: 'getOneRuntimeMap',
    },
  })
  .put('/services/haproxy/runtime/maps/:parent_name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.addPayloadRuntimeMapParams,
    query: ServicesModel.addPayloadRuntimeMapQuery,
    body: 'MapEntries',
    response: { 201: 'MapEntries', 400: 'Error', default: 'Error' },
    detail: {
      tags: ['Maps'],
      summary: 'Add a new map payload',
      description: 'Adds a new map payload.',
      operationId: 'addPayloadRuntimeMap',
    },
  })
  .delete('/services/haproxy/runtime/maps/:parent_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.clearRuntimeMapParams,
    query: ServicesModel.clearRuntimeMapQuery,
    response: { 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Maps'],
      summary: 'Remove all map entries from the map file',
      description: 'Remove all map entries from the map file.',
      operationId: 'clearRuntimeMap',
    },
  })
  .get('/services/haproxy/runtime/maps/:parent_name/entries', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.showRuntimeMapParams,
    response: { 200: 'MapEntries', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Maps'],
      summary: 'Return one map runtime entries',
      description: 'Returns an array of all entries in a given runtime map file.',
      operationId: 'showRuntimeMap',
    },
  })
  .put('/services/haproxy/runtime/maps/:parent_name/entries', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.replaceRuntimeMapEntriesParams,
    query: ServicesModel.replaceRuntimeMapEntriesQuery,
    body: 'MapEntries',
    response: { 200: 'MapEntries', 400: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Maps'],
      summary: 'Replace all entries in a runtime map',
      description: 'Atomically replaces all entries in a runtime map.',
      operationId: 'replaceRuntimeMapEntries',
    },
  })
  .post('/services/haproxy/runtime/maps/:parent_name/entries', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.addMapEntryParams,
    query: ServicesModel.addMapEntryQuery,
    body: 'MapEntry',
    response: { 201: 'MapEntry', 400: 'Error', 409: 'Error', default: 'Error' },
    detail: {
      tags: ['Maps'],
      summary: 'Adds an entry into the map file',
      description: 'Adds an entry into the map file.',
      operationId: 'addMapEntry',
    },
  })
  .get('/services/haproxy/runtime/maps/:parent_name/entries/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getRuntimeMapEntryParams,
    response: { 200: 'MapEntry', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Maps'],
      summary: 'Return one map runtime setting',
      description: "Returns one map runtime setting by it's id.",
      operationId: 'getRuntimeMapEntry',
    },
  })
  .put('/services/haproxy/runtime/maps/:parent_name/entries/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.replaceRuntimeMapEntryParams,
    query: ServicesModel.replaceRuntimeMapEntryQuery,
    body: ServicesModel.replaceRuntimeMapEntryBody,
    response: { 200: 'MapEntry', 400: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Maps'],
      summary: 'Replace the value corresponding to each id in a map',
      description: 'Replaces the value corresponding to each id in a map.',
      operationId: 'replaceRuntimeMapEntry',
    },
  })
  .delete('/services/haproxy/runtime/maps/:parent_name/entries/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deleteRuntimeMapEntryParams,
    query: ServicesModel.deleteRuntimeMapEntryQuery,
    response: { 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Maps'],
      summary: 'Deletes all the map entries from the map by its id',
      description: 'Delete all the map entries from the map by its id.',
      operationId: 'deleteRuntimeMapEntry',
    },
  })
  .get('/services/haproxy/runtime/ssl_ca_files', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SslCaFiles', default: 'Error' },
    detail: {
      tags: ['SSLRuntime'],
      summary: 'Return an array of all SSL CA files',
      description: 'Returns all SSL CA files using the runtime socket.',
      operationId: 'getAllCaFiles',
    },
  })
  .post('/services/haproxy/runtime/ssl_ca_files', ({ body }) => { throw new Error('Not implemented') }, {
    body: ServicesModel.createCaFileBody,
    response: { 201: t.Void(), 400: 'Error', 409: 'Error', default: 'Error' },
    detail: {
      tags: ['SSLRuntime'],
      summary: 'Creates a new SSL CA file',
      description: 'Creates a new SSL CA file using the runtime socket.',
      operationId: 'createCaFile',
    },
  })
  .get('/services/haproxy/runtime/ssl_ca_files/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getCaFileParams,
    response: { 200: 'SslCaFile', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['SSLRuntime'],
      summary: 'Return an SSL CA file',
      description: 'Returns an SSL CA file by name using the runtime socket.',
      operationId: 'getCaFile',
    },
  })
  .put('/services/haproxy/runtime/ssl_ca_files/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.setCaFileParams,
    body: ServicesModel.setCaFileBody,
    response: { 200: t.Void(), 400: 'Error', default: 'Error' },
    detail: {
      tags: ['SSLRuntime'],
      summary: 'Update the contents of a CA file',
      description: 'Replace the contents of a CA file using the runtime socket.',
      operationId: 'setCaFile',
    },
  })
  .delete('/services/haproxy/runtime/ssl_ca_files/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deleteCaFileParams,
    response: { 204: t.Void(), 400: 'Error', default: 'Error' },
    detail: {
      tags: ['SSLRuntime'],
      summary: 'Deletes a CA file',
      description: 'Deletes a CA file',
      operationId: 'deleteCaFile',
    },
  })
  .post('/services/haproxy/runtime/ssl_ca_files/:name/entries', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.addCaEntryParams,
    body: ServicesModel.addCaEntryBody,
    response: { 201: 'SslCertificate', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['SSLRuntime'],
      summary: 'Add a certificate to a CA file',
      description: 'Adds an entry to an existing CA file using the runtime socket.',
      operationId: 'addCaEntry',
    },
  })
  .get('/services/haproxy/runtime/ssl_ca_files/:name/entries/:index', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getCaEntryParams,
    response: { 200: 'SslCertificate', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['SSLRuntime'],
      summary: 'Return an SSL CA file cert entry',
      description: 'Returns an SSL CA file cert entry.',
      operationId: 'getCaEntry',
    },
  })
  .get('/services/haproxy/runtime/ssl_certs', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SslCertificates', default: 'Error' },
    detail: {
      tags: ['SSLRuntime'],
      summary: 'Return a list of SSL certificate files',
      description: 'Returns certificate files descriptions from runtime.',
      operationId: 'getAllCerts',
    },
  })
  .post('/services/haproxy/runtime/ssl_certs', ({ body }) => { throw new Error('Not implemented') }, {
    body: ServicesModel.createCertBody,
    response: { 201: t.Void(), 400: 'Error', 409: 'Error', default: 'Error' },
    detail: {
      tags: ['SSLRuntime'],
      summary: 'Create a new SSL certificate file',
      description: 'Creates a new SSL certificate file using the runtime socket.',
      operationId: 'createCert',
    },
  })
  .get('/services/haproxy/runtime/ssl_certs/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getCertParams,
    response: { 200: 'SslCertificate', default: 'Error' },
    detail: {
      tags: ['SSLRuntime'],
      summary: 'Return one structured certificate',
      description: 'Returns one structured certificate using the runtime socket.',
      operationId: 'getCert',
    },
  })
  .put('/services/haproxy/runtime/ssl_certs/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.replaceCertParams,
    body: ServicesModel.replaceCertBody,
    response: { 200: t.Void(), 400: 'Error', default: 'Error' },
    detail: {
      tags: ['SSLRuntime'],
      summary: 'Replace the contents of a certificate',
      description: 'Sets a certificate payload using the runtime socket.',
      operationId: 'replaceCert',
    },
  })
  .delete('/services/haproxy/runtime/ssl_certs/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deleteCertParams,
    response: { 204: t.Void(), 400: 'Error', default: 'Error' },
    detail: {
      tags: ['SSLRuntime'],
      summary: 'Delete a certificate',
      description: 'Deletes a certificate using the runtime socket.',
      operationId: 'deleteCert',
    },
  })
  .get('/services/haproxy/runtime/ssl_crl_files', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SslCrls', default: 'Error' },
    detail: {
      tags: ['SSLRuntime'],
      summary: 'Return an array of all the CRL files',
      description: 'Returns all the certificate revocation list files using the runtime socket.',
      operationId: 'getAllCrl',
    },
  })
  .post('/services/haproxy/runtime/ssl_crl_files', ({ body }) => { throw new Error('Not implemented') }, {
    body: ServicesModel.createCrlBody,
    response: { 201: t.Void(), 400: 'Error', 409: 'Error', default: 'Error' },
    detail: {
      tags: ['SSLRuntime'],
      summary: 'Create a new CRL file',
      description: 'Creates a new CRL file with its contents using the runtime socket.',
      operationId: 'createCrl',
    },
  })
  .get('/services/haproxy/runtime/ssl_crl_files/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getCrlParams,
    query: ServicesModel.getCrlQuery,
    response: { 200: 'SslCrlEntries', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['SSLRuntime'],
      summary: 'Get the contents of a CRL file',
      description: 'Returns one or all entries in a CRL file using the runtime socket.',
      operationId: 'getCrl',
    },
  })
  .put('/services/haproxy/runtime/ssl_crl_files/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.replaceCrlParams,
    body: ServicesModel.replaceCrlBody,
    response: { 200: t.Void(), 400: 'Error', default: 'Error' },
    detail: {
      tags: ['SSLRuntime'],
      summary: 'Replace the contents of a CRL file',
      description: 'Replaces the contents of a CRL file using the runtime socket.',
      operationId: 'replaceCrl',
    },
  })
  .delete('/services/haproxy/runtime/ssl_crl_files/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deleteCrlParams,
    response: { 204: t.Void(), 400: 'Error', default: 'Error' },
    detail: {
      tags: ['SSLRuntime'],
      summary: 'Delete a CRL file',
      description: 'Deletes a CRL file using the runtime socket.',
      operationId: 'deleteCrl',
    },
  })
  .get('/services/haproxy/runtime/ssl_crt_lists', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SslCrtLists', default: 'Error' },
    detail: {
      tags: ['SSLRuntime'],
      summary: 'Get the list of all crt-list files',
      description: 'Returns an array of crt-list file descriptions from runtime.',
      operationId: 'getAllCrtLists',
    },
  })
  .get('/services/haproxy/runtime/ssl_crt_lists/entries', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.getAllCrtListEntriesQuery,
    response: { 200: 'SslCrtListEntries', default: 'Error' },
    detail: {
      tags: ['SSLRuntime'],
      summary: 'Get all the entries inside a crt-list',
      description:
        'Returns an array of entries present inside the given crt-list file. Their index can be used to delete them.',
      operationId: 'getAllCrtListEntries',
    },
  })
  .post('/services/haproxy/runtime/ssl_crt_lists/entries', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.addCrtListEntryQuery,
    body: 'SslCrtListEntry',
    response: { 201: t.Void(), 400: 'Error', 409: 'Error', default: 'Error' },
    detail: {
      tags: ['SSLRuntime'],
      summary: 'Add an entry into a crt-list',
      description: 'Appends an entry to the given crt-list using the runtime socket.',
      operationId: 'addCrtListEntry',
    },
  })
  .delete('/services/haproxy/runtime/ssl_crt_lists/entries', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.deleteCrtListEntryQuery,
    response: { 204: t.Void(), 400: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['SSLRuntime'],
      summary: 'Delete an entry from a crt-list',
      description: 'Deletes a single entry from the given crt-list using the runtime socket.',
      operationId: 'deleteCrtListEntry',
    },
  })
  .get('/services/haproxy/runtime/stick_tables', () => { throw new Error('Not implemented') }, {
    response: { 200: 'StickTables', default: 'Error' },
    detail: {
      tags: ['StickTable'],
      summary: 'Return Stick Tables',
      description: 'Returns an array of all stick tables.',
      operationId: 'getStickTables',
    },
  })
  .get('/services/haproxy/runtime/stick_tables/:parent_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getStickTableParams,
    response: { 200: 'StickTable', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['StickTable'],
      summary: 'Return Stick Table',
      description: 'Returns one stick table from runtime.',
      operationId: 'getStickTable',
    },
  })
  .get('/services/haproxy/runtime/stick_tables/:parent_name/entries', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getStickTableEntriesParams,
    query: ServicesModel.getStickTableEntriesQuery,
    response: { 200: 'StickTableEntries', default: 'Error' },
    detail: {
      tags: ['StickTable'],
      summary: 'Return Stick Table Entries',
      description: 'Returns an array of all entries in a given stick tables.',
      operationId: 'getStickTableEntries',
    },
  })
  .post('/services/haproxy/runtime/stick_tables/:parent_name/entries', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.setStickTableEntriesParams,
    body: ServicesModel.setStickTableEntriesBody,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['StickTable'],
      summary: 'Set Entry to Stick Table',
      description: 'Create or update a stick-table entry in the table.',
      operationId: 'setStickTableEntries',
    },
  })
  .get('/services/haproxy/sites', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.getSitesQuery,
    response: { 200: 'Sites', default: 'Error' },
    detail: {
      tags: ['Sites'],
      summary: 'Return an array of sites',
      description: 'Returns an array of all configured sites.',
      operationId: 'getSites',
    },
  })
  .post('/services/haproxy/sites', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.createSiteQuery,
    body: 'Site',
    response: { 201: 'Site', 202: 'Site', 400: 'Error', 409: 'Error', default: 'Error' },
    detail: {
      tags: ['Sites'],
      summary: 'Add a site',
      description: 'Adds a new site to the configuration file.',
      operationId: 'createSite',
    },
  })
  .get('/services/haproxy/sites/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getSiteParams,
    query: ServicesModel.getSiteQuery,
    response: { 200: 'Site', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Sites'],
      summary: 'Return a site',
      description: "Returns one site configuration by it's name.",
      operationId: 'getSite',
    },
  })
  .put('/services/haproxy/sites/:name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.replaceSiteParams,
    query: ServicesModel.replaceSiteQuery,
    body: 'Site',
    response: { 200: 'Site', 202: 'Site', 400: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Sites'],
      summary: 'Replace a site',
      description: "Replaces a site configuration by it's name.",
      operationId: 'replaceSite',
    },
  })
  .delete('/services/haproxy/sites/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deleteSiteParams,
    query: ServicesModel.deleteSiteQuery,
    response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Sites'],
      summary: 'Delete a site',
      description: "Deletes a site from the configuration by it's name.",
      operationId: 'deleteSite',
    },
  })
  .get('/services/haproxy/spoe', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Endpoints', default: 'Error' },
    detail: {
      tags: ['Discovery'],
      summary: 'Return list of HAProxy SPOE endpoints',
      description: 'Returns a list of endpoints to be used for SPOE settings of HAProxy.',
      operationId: 'getSpoeEndpoints',
    },
  })
  .get('/services/haproxy/spoe/:parent_name/version', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getSpoeConfigurationVersionParams,
    query: ServicesModel.getSpoeConfigurationVersionQuery,
    response: {
      200: ServicesModel.getSpoeConfigurationVersionResponse200,
      404: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Spoe'],
      summary: 'Return a SPOE configuration version',
      description: 'Returns SPOE configuration version.',
      operationId: 'getSpoeConfigurationVersion',
    },
  })
  .get('/services/haproxy/spoe/spoe_files', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SpoeFiles', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Spoe'],
      summary: 'Return all available SPOE files',
      description: 'Returns all available SPOE files.',
      operationId: 'getAllSpoeFiles',
    },
  })
  .post('/services/haproxy/spoe/spoe_files', ({ body }) => { throw new Error('Not implemented') }, {
    body: ServicesModel.createSpoeBody,
    response: {
      201: ServicesModel.createSpoeResponse201,
      400: 'Error',
      409: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Spoe'],
      summary: 'Creates SPOE file with its entries',
      description: 'Creates SPOE file with its entries.',
      operationId: 'createSpoe',
    },
  })
  .get('/services/haproxy/spoe/spoe_files/:parent_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getOneSpoeFileParams,
    response: { 200: ServicesModel.getOneSpoeFileResponse200, 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Spoe'],
      summary: 'Return one SPOE file',
      description: 'Returns one SPOE file.',
      operationId: 'getOneSpoeFile',
    },
  })
  .delete('/services/haproxy/spoe/spoe_files/:parent_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deleteSpoeFileParams,
    response: { 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Spoe'],
      summary: 'Delete SPOE file',
      description: 'Deletes SPOE file.',
      operationId: 'deleteSpoeFile',
    },
  })
  .get('/services/haproxy/spoe/spoe_files/:parent_name/scopes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getAllSpoeScopeParams,
    query: ServicesModel.getAllSpoeScopeQuery,
    response: { 200: 'SpoeScopes', default: 'Error' },
    detail: {
      tags: ['Spoe'],
      summary: 'Return an array of spoe scopes',
      description: 'Returns an array of all configured spoe scopes.',
      operationId: 'getAllSpoeScope',
    },
  })
  .post('/services/haproxy/spoe/spoe_files/:parent_name/scopes', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.createSpoeScopeParams,
    query: ServicesModel.createSpoeScopeQuery,
    body: 'SpoeScope',
    response: { 201: 'SpoeScope', 400: 'Error', 409: 'Error', default: 'Error' },
    detail: {
      tags: ['Spoe'],
      summary: 'Add a new spoe scope',
      description: 'Adds a new spoe scope.',
      operationId: 'createSpoeScope',
    },
  })
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getSpoeScopeParams,
      query: ServicesModel.getSpoeScopeQuery,
      response: { 200: 'SpoeScope', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['Spoe'],
        summary: 'Return one SPOE scope',
        description: 'Returns one SPOE scope in one SPOE file.',
        operationId: 'getSpoeScope',
      },
    },
  )
  .delete(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteSpoeScopeParams,
      query: ServicesModel.deleteSpoeScopeQuery,
      response: { 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['Spoe'],
        summary: 'Delete a SPOE scope',
        description: 'Deletes a SPOE scope from the configuration file.',
        operationId: 'deleteSpoeScope',
      },
    },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/agents',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllSpoeAgentParams,
      query: ServicesModel.getAllSpoeAgentQuery,
      response: { 200: 'SpoeAgents', default: 'Error' },
      detail: {
        tags: ['Spoe'],
        summary: 'Return an array of spoe agents in one scope',
        description: 'Returns an array of all configured spoe agents in one scope.',
        operationId: 'getAllSpoeAgent',
      },
    },
  )
  .post(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/agents',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createSpoeAgentParams,
      query: ServicesModel.createSpoeAgentQuery,
      body: 'SpoeAgent',
      response: { 201: 'SpoeAgent', 400: 'Error', 409: 'Error', default: 'Error' },
      detail: {
        tags: ['Spoe'],
        summary: 'Add a new spoe agent to scope',
        description: 'Adds a new spoe agent to the spoe scope.',
        operationId: 'createSpoeAgent',
      },
    },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/agents/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getSpoeAgentParams,
      query: ServicesModel.getSpoeAgentQuery,
      response: { 200: 'SpoeAgent', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['Spoe'],
        summary: 'Return a spoe agent',
        description: 'Returns one spoe agent configuration in one SPOE scope.',
        operationId: 'getSpoeAgent',
      },
    },
  )
  .put(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/agents/:name',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceSpoeAgentParams,
      query: ServicesModel.replaceSpoeAgentQuery,
      body: 'SpoeAgent',
      response: { 200: 'SpoeAgent', 400: 'Error', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['Spoe'],
        summary: 'Replace a SPOE agent',
        description: 'Replaces a SPOE agent configuration in one SPOE scope.',
        operationId: 'replaceSpoeAgent',
      },
    },
  )
  .delete(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/agents/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteSpoeAgentParams,
      query: ServicesModel.deleteSpoeAgentQuery,
      response: { 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['Spoe'],
        summary: 'Delete a SPOE agent',
        description: 'Deletes a SPOE agent from the configuration in one SPOE scope.',
        operationId: 'deleteSpoeAgent',
      },
    },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/groups',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllSpoeGroupParams,
      query: ServicesModel.getAllSpoeGroupQuery,
      response: { 200: 'SpoeGroups', default: 'Error' },
      detail: {
        tags: ['Spoe'],
        summary: 'Return an array of SPOE groups',
        description: 'Returns an array of all configured SPOE groups in one SPOE scope.',
        operationId: 'getAllSpoeGroup',
      },
    },
  )
  .post(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/groups',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createSpoeGroupParams,
      query: ServicesModel.createSpoeGroupQuery,
      body: 'SpoeGroup',
      response: { 201: 'SpoeGroup', 400: 'Error', 409: 'Error', default: 'Error' },
      detail: {
        tags: ['Spoe'],
        summary: 'Add a new SPOE groups',
        description: 'Adds a new SPOE groups to the SPOE scope.',
        operationId: 'createSpoeGroup',
      },
    },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/groups/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getSpoeGroupParams,
      query: ServicesModel.getSpoeGroupQuery,
      response: { 200: 'SpoeGroup', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['Spoe'],
        summary: 'Return a SPOE groups',
        description: 'Returns one SPOE groups configuration in one SPOE scope.',
        operationId: 'getSpoeGroup',
      },
    },
  )
  .put(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/groups/:name',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceSpoeGroupParams,
      query: ServicesModel.replaceSpoeGroupQuery,
      body: 'SpoeGroup',
      response: { 200: 'SpoeGroup', 400: 'Error', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['Spoe'],
        summary: 'Replace a SPOE groups',
        description: 'Replaces a SPOE groups configuration in one SPOE scope.',
        operationId: 'replaceSpoeGroup',
      },
    },
  )
  .delete(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/groups/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteSpoeGroupParams,
      query: ServicesModel.deleteSpoeGroupQuery,
      response: { 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['Spoe'],
        summary: 'Delete a SPOE groups',
        description: 'Deletes a SPOE groups from the one SPOE scope.',
        operationId: 'deleteSpoeGroup',
      },
    },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/messages',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getAllSpoeMessageParams,
      query: ServicesModel.getAllSpoeMessageQuery,
      response: { 200: 'SpoeMessages', default: 'Error' },
      detail: {
        tags: ['Spoe'],
        summary: 'Return an array of spoe messages in one scope',
        description: 'Returns an array of all configured spoe messages in one scope.',
        operationId: 'getAllSpoeMessage',
      },
    },
  )
  .post(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/messages',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.createSpoeMessageParams,
      query: ServicesModel.createSpoeMessageQuery,
      body: 'SpoeMessage',
      response: { 201: 'SpoeMessage', 400: 'Error', 409: 'Error', default: 'Error' },
      detail: {
        tags: ['Spoe'],
        summary: 'Add a new spoe message to scope',
        description: 'Adds a new spoe message to the spoe scope.',
        operationId: 'createSpoeMessage',
      },
    },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/messages/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.getSpoeMessageParams,
      query: ServicesModel.getSpoeMessageQuery,
      response: { 200: 'SpoeMessage', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['Spoe'],
        summary: 'Return a spoe message',
        description: 'Returns one spoe message configuration in SPOE scope.',
        operationId: 'getSpoeMessage',
      },
    },
  )
  .put(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/messages/:name',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.replaceSpoeMessageParams,
      query: ServicesModel.replaceSpoeMessageQuery,
      body: 'SpoeMessage',
      response: { 200: 'SpoeMessage', 400: 'Error', 404: 'Error', default: 'Error' },
      detail: {
        tags: ['Spoe'],
        summary: 'Replace a spoe message',
        description: 'Replaces a spoe message configuration in one SPOE scope.',
        operationId: 'replaceSpoeMessage',
      },
    },
  )
  .delete(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/messages/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.deleteSpoeMessageParams,
      query: ServicesModel.deleteSpoeMessageQuery,
      response: { 204: t.Void(), 404: 'Error', default: 'Error' },
      detail: {
        tags: ['Spoe'],
        summary: 'Delete a spoe message',
        description: 'Deletes a spoe message from the SPOE scope.',
        operationId: 'deleteSpoeMessage',
      },
    },
  )
  .get('/services/haproxy/spoe/spoe_files/:parent_name/transactions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getAllSpoeTransactionParams,
    query: ServicesModel.getAllSpoeTransactionQuery,
    response: { 200: 'SpoeTransactions', default: 'Error' },
    detail: {
      tags: ['SpoeTransactions'],
      summary: 'Return list of SPOE configuration transactions.',
      description:
        'Returns a list of SPOE configuration transactions. Transactions can be filtered by their status.',
      operationId: 'getAllSpoeTransaction',
    },
  })
  .post('/services/haproxy/spoe/spoe_files/:parent_name/transactions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.startSpoeTransactionParams,
    query: ServicesModel.startSpoeTransactionQuery,
    response: { 201: 'SpoeTransaction', 429: 'Error', default: 'Error' },
    detail: {
      tags: ['SpoeTransactions'],
      summary: 'Start a new transaction',
      description: "Starts a new transaction and returns it's id",
      operationId: 'startSpoeTransaction',
    },
  })
  .get('/services/haproxy/spoe/spoe_files/:parent_name/transactions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getSpoeTransactionParams,
    response: { 200: 'SpoeTransaction', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['SpoeTransactions'],
      summary: 'Return one SPOE configuration transactions',
      description: 'Returns one SPOE configuration transactions.',
      operationId: 'getSpoeTransaction',
    },
  })
  .put(
    '/services/haproxy/spoe/spoe_files/:parent_name/transactions/:id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServicesModel.commitSpoeTransactionParams,
      query: ServicesModel.commitSpoeTransactionQuery,
      response: {
        200: 'SpoeTransaction',
        202: 'SpoeTransaction',
        400: 'Error',
        404: 'Error',
        default: 'Error',
      },
      detail: {
        tags: ['SpoeTransactions'],
        summary: 'Commit transaction',
        description: 'Commit transaction, execute all operations in transaction and return msg',
        operationId: 'commitSpoeTransaction',
      },
    },
  )
  .delete('/services/haproxy/spoe/spoe_files/:parent_name/transactions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deleteSpoeTransactionParams,
    response: { 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['SpoeTransactions'],
      summary: 'Delete a transaction',
      description: 'Deletes a transaction.',
      operationId: 'deleteSpoeTransaction',
    },
  })
  .get('/services/haproxy/stats', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Endpoints', default: 'Error' },
    detail: {
      tags: ['Discovery'],
      summary: 'Return list of HAProxy stats endpoints',
      description: 'Returns a list of HAProxy stats endpoints.',
      operationId: 'getStatsEndpoints',
    },
  })
  .get('/services/haproxy/stats/native', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.getStatsQuery,
    response: { 200: 'NativeStats', 500: 'Error', default: 'Error' },
    detail: {
      tags: ['Stats'],
      summary: 'Gets stats',
      description: 'Getting stats from the HAProxy.',
      operationId: 'getStats',
    },
  })
  .get('/services/haproxy/storage', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Endpoints', default: 'Error' },
    detail: {
      tags: ['Discovery'],
      summary: 'Return list of HAProxy storage endpoints',
      description:
        'Returns a list of endpoints that use HAProxy storage for persistency, e.g. maps, ssl certificates...',
      operationId: 'getStorageEndpoints',
    },
  })
  .get('/services/haproxy/storage/general', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GeneralFiles', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Storage'],
      summary: 'Return a list of all managed general use files',
      description: 'Returns a list of all managed general use files',
      operationId: 'getAllStorageGeneralFiles',
    },
  })
  .post('/services/haproxy/storage/general', ({ body }) => { throw new Error('Not implemented') }, {
    body: ServicesModel.createStorageGeneralFileBody,
    response: { 201: 'GeneralFile', 400: 'Error', 409: 'Error', default: 'Error' },
    detail: {
      tags: ['Storage'],
      summary: 'Creates a managed storage general use file with contents',
      description: 'Creates a managed storage general use file with contents.',
      operationId: 'createStorageGeneralFile',
    },
  })
  .get('/services/haproxy/storage/general/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getOneStorageGeneralFileParams,
    response: { 200: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Storage'],
      summary: 'Return the contents of one managed general use file from disk',
      description: 'Returns the contents of one managed general use file from disk',
      operationId: 'getOneStorageGeneralFile',
    },
  })
  .put('/services/haproxy/storage/general/:name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.replaceStorageGeneralFileParams,
    query: ServicesModel.replaceStorageGeneralFileQuery,
    body: ServicesModel.replaceStorageGeneralFileBody,
    response: { 202: t.Void(), 204: t.Void(), 400: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Storage'],
      summary: 'Replace contents of a managed general use file on disk',
      description: 'Replaces the contents of a managed general use file on disk',
      operationId: 'replaceStorageGeneralFile',
    },
  })
  .delete('/services/haproxy/storage/general/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deleteStorageGeneralFileParams,
    response: { 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Storage'],
      summary: 'Deletes a managed general use file from disk',
      description: 'Deletes a managed general use file from disk.',
      operationId: 'deleteStorageGeneralFile',
    },
  })
  .get('/services/haproxy/storage/maps', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Maps', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Storage'],
      summary: 'Return a list of all managed map files',
      description: 'Returns a list of all managed map files',
      operationId: 'getAllStorageMapFiles',
    },
  })
  .post('/services/haproxy/storage/maps', ({ body }) => { throw new Error('Not implemented') }, {
    body: ServicesModel.createStorageMapFileBody,
    response: { 201: 'Map', 400: 'Error', 409: 'Error', default: 'Error' },
    detail: {
      tags: ['Storage'],
      summary: 'Creates a managed storage map file with its entries',
      description: 'Creates a managed storage map file with its entries.',
      operationId: 'createStorageMapFile',
    },
  })
  .get('/services/haproxy/storage/maps/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getOneStorageMapParams,
    response: { 200: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Storage'],
      summary: 'Return the contents of one managed map file from disk',
      description: 'Returns the contents of one managed map file from disk',
      operationId: 'getOneStorageMap',
    },
  })
  .put('/services/haproxy/storage/maps/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.replaceStorageMapFileParams,
    query: ServicesModel.replaceStorageMapFileQuery,
    response: { 202: t.Void(), 204: t.Void(), 400: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Storage'],
      summary: 'Replace contents of a managed map file on disk',
      description: 'Replaces the contents of a managed map file on disk',
      operationId: 'replaceStorageMapFile',
    },
  })
  .delete('/services/haproxy/storage/maps/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deleteStorageMapParams,
    response: { 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Storage'],
      summary: 'Deletes a managed map file from disk',
      description: 'Deletes a managed map file from disk.',
      operationId: 'deleteStorageMap',
    },
  })
  .get('/services/haproxy/storage/ssl_certificates', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SslCertificates', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Storage'],
      summary: 'Return all available SSL certificates on disk',
      description: 'Returns all available SSL certificates on disk.',
      operationId: 'getAllStorageSSLCertificates',
    },
  })
  .post('/services/haproxy/storage/ssl_certificates', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.createStorageSSLCertificateQuery,
    body: ServicesModel.createStorageSSLCertificateBody,
    response: {
      201: 'SslCertificate',
      202: 'SslCertificate',
      400: 'Error',
      409: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Storage'],
      summary: 'Create SSL certificate',
      description: 'Creates SSL certificate.',
      operationId: 'createStorageSSLCertificate',
    },
  })
  .get('/services/haproxy/storage/ssl_certificates/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getOneStorageSSLCertificateParams,
    response: { 200: 'SslCertificate', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Storage'],
      summary: 'Return one SSL certificate from disk',
      description: 'Returns one SSL certificate from disk.',
      operationId: 'getOneStorageSSLCertificate',
    },
  })
  .put('/services/haproxy/storage/ssl_certificates/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.replaceStorageSSLCertificateParams,
    query: ServicesModel.replaceStorageSSLCertificateQuery,
    response: {
      200: 'SslCertificate',
      202: 'SslCertificate',
      400: 'Error',
      404: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Storage'],
      summary: 'Replace SSL certificates on disk',
      description: 'Replaces SSL certificate on disk.',
      operationId: 'replaceStorageSSLCertificate',
    },
  })
  .delete('/services/haproxy/storage/ssl_certificates/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deleteStorageSSLCertificateParams,
    query: ServicesModel.deleteStorageSSLCertificateQuery,
    response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Storage'],
      summary: 'Delete SSL certificate from disk',
      description: 'Deletes SSL certificate from disk.',
      operationId: 'deleteStorageSSLCertificate',
    },
  })
  .get('/services/haproxy/storage/ssl_crt_lists', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SslCrtListFiles', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Storage'],
      summary: 'Return all available certificate lists on disk',
      description: 'Returns all available certificate lists on disk.',
      operationId: 'getAllStorageSSLCrtListFiles',
    },
  })
  .post('/services/haproxy/storage/ssl_crt_lists', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.createStorageSSLCrtListFileQuery,
    body: ServicesModel.createStorageSSLCrtListFileBody,
    response: {
      201: 'SslCrtListFile',
      202: 'SslCrtListFile',
      400: 'Error',
      409: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Storage'],
      summary: 'Create a certificate list',
      description: 'Creates a certificate list.',
      operationId: 'createStorageSSLCrtListFile',
    },
  })
  .get('/services/haproxy/storage/ssl_crt_lists/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getOneStorageSSLCrtListFileParams,
    response: { 200: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Storage'],
      summary: 'Return one certificate list from disk',
      description: 'Returns one certificate list from disk.',
      operationId: 'getOneStorageSSLCrtListFile',
    },
  })
  .put('/services/haproxy/storage/ssl_crt_lists/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.replaceStorageSSLCrtListFileParams,
    query: ServicesModel.replaceStorageSSLCrtListFileQuery,
    response: {
      200: 'SslCrtListFile',
      202: 'SslCrtListFile',
      400: 'Error',
      404: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Storage'],
      summary: 'Replace a certificate lists on disk',
      description: 'Replaces a certificate list on disk.',
      operationId: 'replaceStorageSSLCrtListFile',
    },
  })
  .delete('/services/haproxy/storage/ssl_crt_lists/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deleteStorageSSLCrtListFileParams,
    query: ServicesModel.deleteStorageSSLCrtListFileQuery,
    response: { 202: t.Void(), 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Storage'],
      summary: 'Delete a certificate list from disk',
      description: 'Deletes a certificate list from disk.',
      operationId: 'deleteStorageSSLCrtListFile',
    },
  })
  .get('/services/haproxy/storage/ssl_crt_lists/:name/entries', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getStorageSSLCrtListEntriesParams,
    response: { 200: 'SslCrtListEntries', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Storage'],
      summary: 'Returns all the entries in a CrtList',
      description: 'Returns all the entries in a certificate list.',
      operationId: 'getStorageSSLCrtListEntries',
    },
  })
  .post('/services/haproxy/storage/ssl_crt_lists/:name/entries', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.createStorageSSLCrtListEntryParams,
    query: ServicesModel.createStorageSSLCrtListEntryQuery,
    body: 'SslCrtListEntry',
    response: {
      201: 'SslCrtListEntry',
      202: t.Void(),
      400: 'Error',
      409: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Storage'],
      summary: 'Creates a new entry in a CrtList',
      description: 'Creates a new entry in a certificate list.',
      operationId: 'createStorageSSLCrtListEntry',
    },
  })
  .delete('/services/haproxy/storage/ssl_crt_lists/:name/entries', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deleteStorageSSLCrtListEntryParams,
    query: ServicesModel.deleteStorageSSLCrtListEntryQuery,
    response: { 202: t.Void(), 204: t.Void(), 400: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Storage'],
      summary: 'Deletes an entry from CrtList file',
      description: 'Deletes an entry from a certificate list.',
      operationId: 'deleteStorageSSLCrtListEntry',
    },
  })
  .get('/services/haproxy/transactions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.getTransactionsQuery,
    response: { 200: 'Transactions', default: 'Error' },
    detail: {
      tags: ['Transactions'],
      summary: 'Return list of HAProxy configuration transactions.',
      description:
        'Returns a list of HAProxy configuration transactions. Transactions can be filtered by their status.',
      operationId: 'getTransactions',
    },
  })
  .post('/services/haproxy/transactions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.startTransactionQuery,
    response: { 201: 'Transaction', 429: 'Error', default: 'Error' },
    detail: {
      tags: ['Transactions'],
      summary: 'Start a new transaction',
      description: "Starts a new transaction and returns it's id",
      operationId: 'startTransaction',
    },
  })
  .get('/services/haproxy/transactions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.getTransactionParams,
    response: { 200: 'Transaction', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Transactions'],
      summary: 'Return one HAProxy configuration transactions',
      description: 'Returns one HAProxy configuration transactions.',
      operationId: 'getTransaction',
    },
  })
  .put('/services/haproxy/transactions/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.commitTransactionParams,
    query: ServicesModel.commitTransactionQuery,
    response: {
      200: 'Transaction',
      202: 'Transaction',
      400: 'Error',
      404: 'Error',
      406: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Transactions'],
      summary: 'Commit transaction',
      description: 'Commit transaction, execute all operations in transaction and return msg',
      operationId: 'commitTransaction',
    },
  })
  .delete('/services/haproxy/transactions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.deleteTransactionParams,
    response: { 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Transactions'],
      summary: 'Delete a transaction',
      description: 'Deletes a transaction.',
      operationId: 'deleteTransaction',
    },
  })
