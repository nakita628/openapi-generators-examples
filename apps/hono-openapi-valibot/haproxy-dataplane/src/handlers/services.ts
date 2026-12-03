import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AclSchema,
  AclFileSchema,
  AclFileEntrySchema,
  AclFilesSchema,
  AclFilesEntriesSchema,
  AclsSchema,
  AcmeProviderSchema,
  AcmeProvidersSchema,
  AcmeStatusSchema,
  BackendSchema,
  BackendSwitchingRuleSchema,
  BackendSwitchingRulesSchema,
  BackendsSchema,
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
  FcgiAppSchema,
  FcgiAppsSchema,
  FilterSchema,
  FilterConfigSchema,
  FilterConfigsSchema,
  FilterRuleSchema,
  FilterRulesSchema,
  FilterSequenceSchema,
  FilterSequencesSchema,
  FiltersSchema,
  ForceBeSwitchSchema,
  ForceBeSwitchesSchema,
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
  LogProfilesSchema,
  LogTargetSchema,
  LogTargetsSchema,
  LoggersSectionSchema,
  LoggersSectionsSchema,
  MailerEntriesSchema,
  MailerEntrySchema,
  MailersSectionSchema,
  MailersSectionsSchema,
  MapSchema,
  MapEntriesSchema,
  MapEntrySchema,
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
  TraceEntrySchema,
  TracesSchema,
  TransactionSchema,
  TransactionsSchema,
  UserSchema,
  UserlistSchema,
  UserlistsSchema,
  UsersSchema,
  AlreadyExistsResponse,
  BadRequestResponse,
  DefaultErrorResponse,
  NotAcceptableResponse,
  NotFoundResponse,
  TooManyRequestsResponse,
} from '../components'

export const servicesHandler = new Hono()
  .get(
    '/services',
    describeRoute({
      description: 'Returns a list of API managed services endpoints.',
      operationId: 'getServicesEndpoints',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndpointsSchema) } },
          description: 'Success',
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return list of service endpoints',
      tags: ['Discovery'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy',
    describeRoute({
      description: 'Returns a list of HAProxy related endpoints.',
      operationId: 'getHaproxyEndpoints',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndpointsSchema) } },
          description: 'Success',
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return list of HAProxy related endpoints',
      tags: ['Discovery'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration',
    describeRoute({
      description:
        'Returns a list of endpoints to be used for advanced configuration of HAProxy objects.',
      operationId: 'getConfigurationEndpoints',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndpointsSchema) } },
          description: 'Success',
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return list of HAProxy advanced configuration endpoints',
      tags: ['Discovery'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/acme',
    describeRoute({
      description: 'Returns an array of all configured ACME providers.',
      operationId: 'getAcmeProviders',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AcmeProvidersSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of ACME providers',
      tags: ['Acme'],
    }),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/acme',
    describeRoute({
      description: 'Adds a new ACME provider to the configuration file.',
      operationId: 'createAcmeProvider',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AcmeProviderSchema) } },
          description: 'ACME provider created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(AcmeProviderSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add an ACME provider',
      tags: ['Acme'],
    }),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', AcmeProviderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/acme/:name',
    describeRoute({
      description: 'Returns one ACME provider configuration by its name.',
      operationId: 'getAcmeProvider',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AcmeProviderSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return an ACME provider',
      tags: ['Acme'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/acme/:name',
    describeRoute({
      description: 'Replaces an ACME provider configuration by its name.',
      operationId: 'editAcmeProvider',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AcmeProviderSchema) } },
          description: 'ACME provider replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(AcmeProviderSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace an ACME provider',
      tags: ['Acme'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', AcmeProviderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/acme/:name',
    describeRoute({
      description: 'Deletes an ACME provider from the configuration by its name.',
      operationId: 'deleteAcmeProvider',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'ACME provider deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete an ACME provider',
      tags: ['Acme'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends',
    describeRoute({
      description: 'Returns an array of all configured backends.',
      operationId: 'getBackends',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BackendsSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of backends',
      tags: ['Backend'],
    }),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends',
    describeRoute({
      description: 'Adds a new backend to the configuration file.',
      operationId: 'createBackend',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(BackendSchema) } },
          description: 'Backend created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(BackendSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a backend',
      tags: ['Backend'],
    }),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    ),
    validator('json', BackendSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:name',
    describeRoute({
      description: 'Returns one backend configuration by its name.',
      operationId: 'getBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BackendSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return a backend',
      tags: ['Backend'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:name',
    describeRoute({
      description: 'Replaces a backend configuration by its name.',
      operationId: 'replaceBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BackendSchema) } },
          description: 'Backend replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(BackendSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a backend',
      tags: ['Backend'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    ),
    validator('json', BackendSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:name',
    describeRoute({
      description: 'Deletes a backend from the configuration by its name.',
      operationId: 'deleteBackend',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Backend deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a backend',
      tags: ['Backend'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/acls',
    describeRoute({
      description: 'Returns all ACL lines that are configured in specified Backend.',
      operationId: 'getAllAclBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AclsSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all ACL lines',
      tags: ['ACL'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ acl_name: v.string(), transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/acls',
    describeRoute({
      description:
        'Replaces a whole list of ACLs with the list given in parameter for the specified Backend.',
      operationId: 'replaceAllAclBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AclsSchema) } },
          description: 'All ACL lines replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(AclsSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace an ACL list',
      tags: ['ACL'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', AclsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/acls/:index',
    describeRoute({
      description: 'Returns one ACL line configuration by its index in the specified Backend.',
      operationId: 'getAclBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AclSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one ACL line',
      tags: ['ACL'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/acls/:index',
    describeRoute({
      description: 'Replaces a ACL line configuration by its index in the specified Backend.',
      operationId: 'replaceAclBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AclSchema) } },
          description: 'ACL line replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(AclSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a ACL line',
      tags: ['ACL'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', AclSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/acls/:index',
    describeRoute({
      description: 'Adds a new ACL line of the specified type in the specified Backend.',
      operationId: 'createAclBackend',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AclSchema) } },
          description: 'ACL line created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(AclSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new ACL line',
      tags: ['ACL'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', AclSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/acls/:index',
    describeRoute({
      description: 'Deletes a ACL line configuration by its index from the specified Backend.',
      operationId: 'deleteAclBackend',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'ACL line deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a ACL line',
      tags: ['ACL'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/filter_configs',
    describeRoute({
      description: 'Returns all Filter Configs that are configured in specified Backend.',
      operationId: 'getAllFilterConfigBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterConfigsSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all Filter Configs',
      tags: ['FilterConfig'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/filter_configs',
    describeRoute({
      description: 'Replaces a whole list of Filter Configs with the list given in parameter',
      operationId: 'replaceAllFilterConfigBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterConfigsSchema) } },
          description: 'All Filter Config lines replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(FilterConfigsSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Filter Config list',
      tags: ['FilterConfig'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', FilterConfigsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/filter_configs/:index',
    describeRoute({
      description:
        "Returns one Filter Config configuration by it's index in the specified Backend.",
      operationId: 'getFilterConfigBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterConfigSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one Filter Config',
      tags: ['FilterConfig'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/filter_configs/:index',
    describeRoute({
      description: "Replaces a Filter Config configuration by it's index in the specified Backend.",
      operationId: 'replaceFilterConfigBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterConfigSchema) } },
          description: 'Filter Config replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(FilterConfigSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Filter Config',
      tags: ['FilterConfig'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', FilterConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/filter_configs/:index',
    describeRoute({
      description: 'Adds a new Filter Config of the specified class in the specified Backend.',
      operationId: 'createFilterConfigBackend',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(FilterConfigSchema) } },
          description: 'Filter Config created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(FilterConfigSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new Filter Config',
      tags: ['FilterConfig'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', FilterConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/filter_configs/:index',
    describeRoute({
      description:
        "Deletes a Filter Config configuration by it's index from the specified Backend.",
      operationId: 'deleteFilterConfigBackend',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Filter Config deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a Filter Config',
      tags: ['FilterConfig'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/filter_rules',
    describeRoute({
      description: 'Returns all Filter Rules that are configured in specified Backend.',
      operationId: 'getAllFilterRuleBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterRulesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all Filter Rules',
      tags: ['FilterRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/filter_rules',
    describeRoute({
      description: 'Replaces a whole list of Filter Rules with the list given in parameter',
      operationId: 'replaceAllFilterRuleBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterRulesSchema) } },
          description: 'All Filter Rule lines replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(FilterRulesSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Filter Rule list',
      tags: ['FilterRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', FilterRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/filter_rules/:index',
    describeRoute({
      description: "Returns one Filter Rule configuration by it's index in the specified Backend.",
      operationId: 'getFilterRuleBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterRuleSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one Filter Rule',
      tags: ['FilterRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/filter_rules/:index',
    describeRoute({
      description: "Replaces a Filter Rule configuration by it's index in the specified Backend.",
      operationId: 'replaceFilterRuleBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterRuleSchema) } },
          description: 'Filter Rule replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(FilterRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Filter Rule',
      tags: ['FilterRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', FilterRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/filter_rules/:index',
    describeRoute({
      description: 'Adds a new Filter Rule in the specified Backend.',
      operationId: 'createFilterRuleBackend',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(FilterRuleSchema) } },
          description: 'Filter Rule created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(FilterRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new Filter Rule',
      tags: ['FilterRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', FilterRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/filter_rules/:index',
    describeRoute({
      description: "Deletes a Filter Rule configuration by it's index from the specified Backend.",
      operationId: 'deleteFilterRuleBackend',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Filter Rule deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a Filter Rule',
      tags: ['FilterRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/filter_sequences',
    describeRoute({
      description: 'Returns all Filter Sequences that are configured in specified Backend.',
      operationId: 'getAllFilterSequenceBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterSequencesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all Filter Sequences',
      tags: ['FilterSequence'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/filter_sequences',
    describeRoute({
      description: 'Replaces a whole list of Filter Sequences with the list given in parameter',
      operationId: 'replaceAllFilterSequenceBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterSequencesSchema) } },
          description: 'All Filter Sequence lines replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(FilterSequencesSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Filter Sequence list',
      tags: ['FilterSequence'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', FilterSequencesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/filter_sequences/:index',
    describeRoute({
      description:
        "Returns one Filter Sequence configuration by it's index in the specified Backend.",
      operationId: 'getFilterSequenceBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterSequenceSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one Filter Sequence',
      tags: ['FilterSequence'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/filter_sequences/:index',
    describeRoute({
      description:
        "Replaces a Filter Sequence configuration by it's index in the specified Backend.",
      operationId: 'replaceFilterSequenceBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterSequenceSchema) } },
          description: 'Filter Sequence replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(FilterSequenceSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Filter Sequence',
      tags: ['FilterSequence'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', FilterSequenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/filter_sequences/:index',
    describeRoute({
      description: 'Adds a new Filter Sequence in the specified Backend.',
      operationId: 'createFilterSequenceBackend',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(FilterSequenceSchema) } },
          description: 'Filter Sequence created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(FilterSequenceSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new Filter Sequence',
      tags: ['FilterSequence'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', FilterSequenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/filter_sequences/:index',
    describeRoute({
      description:
        "Deletes a Filter Sequence configuration by it's index from the specified Backend.",
      operationId: 'deleteFilterSequenceBackend',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Filter Sequence deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a Filter Sequence',
      tags: ['FilterSequence'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/filters',
    describeRoute({
      description: 'Returns all Filters that are configured in specified Backend.',
      operationId: 'getAllFilterBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FiltersSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all Filters',
      tags: ['Filter'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/filters',
    describeRoute({
      description:
        'Replaces a whole list of Filters with the list given in parameter for the specified Backend.',
      operationId: 'replaceAllFilterBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FiltersSchema) } },
          description: 'All Filters replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(FiltersSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Filter list',
      tags: ['Filter'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', FiltersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/filters/:index',
    describeRoute({
      description: 'Returns one Filter configuration by its index in the specified Backend.',
      operationId: 'getFilterBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one Filter',
      tags: ['Filter'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/filters/:index',
    describeRoute({
      description: 'Replaces a Filter configuration by its index in the specified Backend.',
      operationId: 'replaceFilterBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterSchema) } },
          description: 'Filter replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(FilterSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Filter',
      tags: ['Filter'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', FilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/filters/:index',
    describeRoute({
      description: 'Adds a new Filter of the specified type in the specified Backend.',
      operationId: 'createFilterBackend',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(FilterSchema) } },
          description: 'Filter created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(FilterSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new Filter',
      tags: ['Filter'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', FilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/filters/:index',
    describeRoute({
      description: 'Deletes a Filter configuration by its index from the specified Backend.',
      operationId: 'deleteFilterBackend',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Filter deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a Filter',
      tags: ['Filter'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/http_after_response_rules',
    describeRoute({
      description:
        'Returns all HTTP After Response Rules that are configured in specified Backend.',
      operationId: 'getAllHTTPAfterResponseRuleBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpAfterResponseRulesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all HTTP After Response Rules',
      tags: ['HTTPAfterResponseRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_after_response_rules',
    describeRoute({
      description:
        'Replaces a whole list of HTTP After Response Rules with the list given in parameter for the specified Backend.',
      operationId: 'replaceAllHTTPAfterResponseRuleBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpAfterResponseRulesSchema) } },
          description: 'All HTTP After Response Rules replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpAfterResponseRulesSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace an HTTP After Response Rule list',
      tags: ['HTTPAfterResponseRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpAfterResponseRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/http_after_response_rules/:index',
    describeRoute({
      description:
        'Returns one HTTP After Response Rule configuration by its index in the specified Backend.',
      operationId: 'getHTTPAfterResponseRuleBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpAfterResponseRuleSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one HTTP After Response Rule',
      tags: ['HTTPAfterResponseRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_after_response_rules/:index',
    describeRoute({
      description:
        'Replaces a HTTP After Response Rule configuration by its index in the specified Backend.',
      operationId: 'replaceHTTPAfterResponseRuleBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpAfterResponseRuleSchema) } },
          description: 'HTTP After Response Rule replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpAfterResponseRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a HTTP After Response Rule',
      tags: ['HTTPAfterResponseRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpAfterResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/http_after_response_rules/:index',
    describeRoute({
      description:
        'Adds a new HTTP After Response Rule of the specified type in the specified Backend.',
      operationId: 'createHTTPAfterResponseRuleBackend',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(HttpAfterResponseRuleSchema) } },
          description: 'HTTP After Response Rule created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpAfterResponseRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new HTTP After Response Rule',
      tags: ['HTTPAfterResponseRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpAfterResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/http_after_response_rules/:index',
    describeRoute({
      description:
        'Deletes a HTTP After Response Rule configuration by its index from the specified Backend.',
      operationId: 'deleteHTTPAfterResponseRuleBackend',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'HTTP After Response Rule deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a HTTP After Response Rule',
      tags: ['HTTPAfterResponseRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/http_checks',
    describeRoute({
      description: 'Returns all HTTP Checks that are configured in specified Backend.',
      operationId: 'getAllHTTPCheckBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpChecksSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all HTTP Checks',
      tags: ['HTTPCheck'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_checks',
    describeRoute({
      description:
        'Replaces a whole list of HTTP Checks with the list given in parameter for the specified Backend.',
      operationId: 'replaceAllHTTPCheckBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpChecksSchema) } },
          description: 'All HTTP Checks replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpChecksSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace an HTTP Check list',
      tags: ['HTTPCheck'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpChecksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/http_checks/:index',
    describeRoute({
      description: 'Returns one HTTP Check configuration by its index in the specified Backend.',
      operationId: 'getHTTPCheckBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpCheckSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one HTTP Check',
      tags: ['HTTPCheck'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_checks/:index',
    describeRoute({
      description: 'Replaces a HTTP Check configuration by its index in the specified Backend.',
      operationId: 'replaceHTTPCheckBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpCheckSchema) } },
          description: 'HTTP Check replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpCheckSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a HTTP Check',
      tags: ['HTTPCheck'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/http_checks/:index',
    describeRoute({
      description: 'Adds a new HTTP Check of the specified type in the specified Backend.',
      operationId: 'createHTTPCheckBackend',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(HttpCheckSchema) } },
          description: 'HTTP Check created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpCheckSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new HTTP Check',
      tags: ['HTTPCheck'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/http_checks/:index',
    describeRoute({
      description: 'Deletes a HTTP Check configuration by its index from the specified Backend.',
      operationId: 'deleteHTTPCheckBackend',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'HTTP Check deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a HTTP Check',
      tags: ['HTTPCheck'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/http_error_rules',
    describeRoute({
      description: 'Returns all HTTP Error Rules that are configured in specified Backend.',
      operationId: 'getAllHTTPErrorRuleBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpErrorRulesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all HTTP Error Rules',
      tags: ['HTTPErrorRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_error_rules',
    describeRoute({
      description:
        'Replaces a whole list of HTTP Error Rules with the list given in parameter for the specified Backend.',
      operationId: 'replaceAllHTTPErrorRuleBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpErrorRulesSchema) } },
          description: 'All HTTP Error Rules replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpErrorRulesSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace an HTTP Error Rule list',
      tags: ['HTTPErrorRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpErrorRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/http_error_rules/:index',
    describeRoute({
      description:
        'Returns one HTTP Error Rule configuration by its index in the specified Backend.',
      operationId: 'getHTTPErrorRuleBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpErrorRuleSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one HTTP Error Rule',
      tags: ['HTTPErrorRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_error_rules/:index',
    describeRoute({
      description:
        'Replaces a HTTP Error Rule configuration by its index in the specified Backend.',
      operationId: 'replaceHTTPErrorRuleBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpErrorRuleSchema) } },
          description: 'HTTP Error Rule replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpErrorRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a HTTP Error Rule',
      tags: ['HTTPErrorRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpErrorRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/http_error_rules/:index',
    describeRoute({
      description: 'Adds a new HTTP Error Rule of the specified type in the specified Backend.',
      operationId: 'createHTTPErrorRuleBackend',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(HttpErrorRuleSchema) } },
          description: 'HTTP Error Rule created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpErrorRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new HTTP Error Rule',
      tags: ['HTTPErrorRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpErrorRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/http_error_rules/:index',
    describeRoute({
      description:
        'Deletes a HTTP Error Rule configuration by its index from the specified Backend.',
      operationId: 'deleteHTTPErrorRuleBackend',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'HTTP Error Rule deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a HTTP Error Rule',
      tags: ['HTTPErrorRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/http_request_rules',
    describeRoute({
      description: 'Returns all HTTP Request Rules that are configured in specified Backend.',
      operationId: 'getAllHTTPRequestRuleBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpRequestRulesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all HTTP Request Rules',
      tags: ['HTTPRequestRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_request_rules',
    describeRoute({
      description:
        'Replaces a whole list of HTTP Request Rules with the list given in parameter for the specified Backend.',
      operationId: 'replaceAllHTTPRequestRuleBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpRequestRulesSchema) } },
          description: 'All HTTP Request Rules replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpRequestRulesSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace an HTTP Request Rule list',
      tags: ['HTTPRequestRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpRequestRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/http_request_rules/:index',
    describeRoute({
      description:
        'Returns one HTTP Request Rule configuration by its index in the specified Backend.',
      operationId: 'getHTTPRequestRuleBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpRequestRuleSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one HTTP Request Rule',
      tags: ['HTTPRequestRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_request_rules/:index',
    describeRoute({
      description:
        'Replaces a HTTP Request Rule configuration by its index in the specified Backend.',
      operationId: 'replaceHTTPRequestRuleBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpRequestRuleSchema) } },
          description: 'HTTP Request Rule replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpRequestRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a HTTP Request Rule',
      tags: ['HTTPRequestRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpRequestRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/http_request_rules/:index',
    describeRoute({
      description: 'Adds a new HTTP Request Rule of the specified type in the specified Backend.',
      operationId: 'createHTTPRequestRuleBackend',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(HttpRequestRuleSchema) } },
          description: 'HTTP Request Rule created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpRequestRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new HTTP Request Rule',
      tags: ['HTTPRequestRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpRequestRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/http_request_rules/:index',
    describeRoute({
      description:
        'Deletes a HTTP Request Rule configuration by its index from the specified Backend.',
      operationId: 'deleteHTTPRequestRuleBackend',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'HTTP Request Rule deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a HTTP Request Rule',
      tags: ['HTTPRequestRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/http_response_rules',
    describeRoute({
      description: 'Returns all HTTP Response Rules that are configured in specified Backend.',
      operationId: 'getAllHTTPResponseRuleBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpResponseRulesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all HTTP Response Rules',
      tags: ['HTTPResponseRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_response_rules',
    describeRoute({
      description:
        'Replaces a whole list of HTTP Response Rules with the list given in parameter for the specified Backend.',
      operationId: 'replaceAllHTTPResponseRuleBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpResponseRulesSchema) } },
          description: 'All HTTP Response Rules replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpResponseRulesSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace an HTTP Response Rule list',
      tags: ['HTTPResponseRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpResponseRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/http_response_rules/:index',
    describeRoute({
      description:
        'Returns one HTTP Response Rule configuration by its index in the specified Backend.',
      operationId: 'getHTTPResponseRuleBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpResponseRuleSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one HTTP Response Rule',
      tags: ['HTTPResponseRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_response_rules/:index',
    describeRoute({
      description:
        'Replaces a HTTP Response Rule configuration by its index in the specified Backend.',
      operationId: 'replaceHTTPResponseRuleBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpResponseRuleSchema) } },
          description: 'HTTP Response Rule replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpResponseRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a HTTP Response Rule',
      tags: ['HTTPResponseRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/http_response_rules/:index',
    describeRoute({
      description: 'Adds a new HTTP Response Rule of the specified type in the specified Backend.',
      operationId: 'createHTTPResponseRuleBackend',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(HttpResponseRuleSchema) } },
          description: 'HTTP Response Rule created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpResponseRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new HTTP Response Rule',
      tags: ['HTTPResponseRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/http_response_rules/:index',
    describeRoute({
      description:
        'Deletes a HTTP Response Rule configuration by its index from the specified Backend.',
      operationId: 'deleteHTTPResponseRuleBackend',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'HTTP Response Rule deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a HTTP Response Rule',
      tags: ['HTTPResponseRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/log_targets',
    describeRoute({
      description: 'Returns all Log Targets that are configured in specified Backend.',
      operationId: 'getAllLogTargetBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LogTargetsSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all Log Targets',
      tags: ['LogTarget'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/log_targets',
    describeRoute({
      description:
        'Replaces a whole list of Log Targets with the list given in parameter for the specified Backend.',
      operationId: 'replaceAllLogTargetBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LogTargetsSchema) } },
          description: 'All Log Targets replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(LogTargetsSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Log Target list',
      tags: ['LogTarget'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', LogTargetsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/log_targets/:index',
    describeRoute({
      description: 'Returns one Log Target configuration by its index in the specified Backend.',
      operationId: 'getLogTargetBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LogTargetSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one Log Target',
      tags: ['LogTarget'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/log_targets/:index',
    describeRoute({
      description: 'Replaces a Log Target configuration by its index in the specified Backend.',
      operationId: 'replaceLogTargetBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LogTargetSchema) } },
          description: 'Log Target replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(LogTargetSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Log Target',
      tags: ['LogTarget'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/log_targets/:index',
    describeRoute({
      description: 'Adds a new Log Target of the specified type in the specified Backend.',
      operationId: 'createLogTargetBackend',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LogTargetSchema) } },
          description: 'Log Target created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(LogTargetSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new Log Target',
      tags: ['LogTarget'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/log_targets/:index',
    describeRoute({
      description: 'Deletes a Log Target configuration by its index from the specified Backend.',
      operationId: 'deleteLogTargetBackend',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Log Target deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a Log Target',
      tags: ['LogTarget'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/server_switching_rules',
    describeRoute({
      description: 'Returns all Server Switching Rules that are configured in specified backend.',
      operationId: 'getServerSwitchingRules',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServerSwitchingRulesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all Server Switching Rules',
      tags: ['ServerSwitchingRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/server_switching_rules',
    describeRoute({
      description:
        'Replaces a whole list of Server Switching Rules with the list given in parameter for the specified backend.',
      operationId: 'replaceServerSwitchingRules',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServerSwitchingRulesSchema) } },
          description: 'All Server Switching Rules replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(ServerSwitchingRulesSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Server Switching Rule list',
      tags: ['ServerSwitchingRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', ServerSwitchingRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/server_switching_rules/:index',
    describeRoute({
      description:
        'Returns one Server Switching Rule configuration by its index in the specified backend.',
      operationId: 'getServerSwitchingRule',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServerSwitchingRuleSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one Server Switching Rule',
      tags: ['ServerSwitchingRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/server_switching_rules/:index',
    describeRoute({
      description:
        'Replaces a Server Switching Rule configuration by its index in the specified backend.',
      operationId: 'replaceServerSwitchingRule',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServerSwitchingRuleSchema) } },
          description: 'Server Switching Rule replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(ServerSwitchingRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Server Switching Rule',
      tags: ['ServerSwitchingRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', ServerSwitchingRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/server_switching_rules/:index',
    describeRoute({
      description: 'Adds a new Server Switching Rule in the specified backend.',
      operationId: 'createServerSwitchingRule',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ServerSwitchingRuleSchema) } },
          description: 'Server Switching Rule created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(ServerSwitchingRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new Server Switching Rule',
      tags: ['ServerSwitchingRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', ServerSwitchingRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/server_switching_rules/:index',
    describeRoute({
      description:
        'Deletes a Server Switching Rule configuration by its index from the specified backend.',
      operationId: 'deleteServerSwitchingRule',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Server Switching Rule deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a Server Switching Rule',
      tags: ['ServerSwitchingRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/server_templates',
    describeRoute({
      description: 'Returns all server templates that are configured in specified backend.',
      operationId: 'getServerTemplates',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServerTemplatesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of server templates',
      tags: ['ServerTemplate'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/server_templates',
    describeRoute({
      description: 'Adds a new server template in the specified backend.',
      operationId: 'createServerTemplate',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ServerTemplateSchema) } },
          description: 'Server Template created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(ServerTemplateSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new server template',
      tags: ['ServerTemplate'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', ServerTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/server_templates/:prefix',
    describeRoute({
      description:
        'Returns one server template configuration by its prefix in the specified backend.',
      operationId: 'getServerTemplate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServerTemplateSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one server template',
      tags: ['ServerTemplate'],
    }),
    validator(
      'param',
      v.object({
        prefix: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/server_templates/:prefix',
    describeRoute({
      description:
        'Replaces a server template configuration by its prefix in the specified backend.',
      operationId: 'replaceServerTemplate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServerTemplateSchema) } },
          description: 'Server Template replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(ServerTemplateSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a server template',
      tags: ['ServerTemplate'],
    }),
    validator(
      'param',
      v.object({
        prefix: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', ServerTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/server_templates/:prefix',
    describeRoute({
      description:
        'Deletes a server template configuration by its prefix from the specified backend.',
      operationId: 'deleteServerTemplate',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Server Template deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a server template',
      tags: ['ServerTemplate'],
    }),
    validator(
      'param',
      v.object({
        prefix: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/servers',
    describeRoute({
      description: 'Returns all servers that are configured in specified Backend.',
      operationId: 'getAllServerBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServersSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of servers',
      tags: ['Server'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/servers',
    describeRoute({
      description: 'Adds a new server in the specified Backend.',
      operationId: 'createServerBackend',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ServerSchema) } },
          description: 'Server created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(ServerSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new server',
      tags: ['Server'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', ServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/servers/:name',
    describeRoute({
      description: 'Returns one server configuration by its name in the specified Backend.',
      operationId: 'getServerBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServerSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one server',
      tags: ['Server'],
    }),
    validator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/servers/:name',
    describeRoute({
      description: 'Replaces a server configuration by its name in the specified Backend.',
      operationId: 'replaceServerBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServerSchema) } },
          description: 'Server replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(ServerSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a server',
      tags: ['Server'],
    }),
    validator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', ServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/servers/:name',
    describeRoute({
      description: 'Deletes a server configuration by its name from the specified Backend.',
      operationId: 'deleteServerBackend',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Server deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a server',
      tags: ['Server'],
    }),
    validator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/stick_rules',
    describeRoute({
      description: 'Returns all Stick Rules that are configured in specified backend.',
      operationId: 'getStickRules',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StickRulesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all Stick Rules',
      tags: ['StickRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/stick_rules',
    describeRoute({
      description:
        'Replaces a whole list of Stick Rules with the list given in parameter for the specified backend.',
      operationId: 'replaceStickRules',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StickRulesSchema) } },
          description: 'All Stick Rules replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(StickRulesSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Stick Rule list',
      tags: ['StickRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', StickRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/stick_rules/:index',
    describeRoute({
      description: 'Returns one Stick Rule configuration by its index in the specified backend.',
      operationId: 'getStickRule',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StickRuleSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one Stick Rule',
      tags: ['StickRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/stick_rules/:index',
    describeRoute({
      description: 'Replaces a Stick Rule configuration by its index in the specified backend.',
      operationId: 'replaceStickRule',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StickRuleSchema) } },
          description: 'Stick Rule replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(StickRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Stick Rule',
      tags: ['StickRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', StickRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/stick_rules/:index',
    describeRoute({
      description: 'Adds a new Stick Rule in the specified backend.',
      operationId: 'createStickRule',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(StickRuleSchema) } },
          description: 'Stick Rule created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(StickRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new Stick Rule',
      tags: ['StickRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', StickRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/stick_rules/:index',
    describeRoute({
      description: 'Deletes a Stick Rule configuration by its index from the specified backend.',
      operationId: 'deleteStickRule',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Stick Rule deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a Stick Rule',
      tags: ['StickRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/tcp_checks',
    describeRoute({
      description: 'Returns all TCP Checks that are configured in specified Backend.',
      operationId: 'getAllTCPCheckBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TcpChecksSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all TCP Checks',
      tags: ['TCPCheck'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/tcp_checks',
    describeRoute({
      description:
        'Replaces a whole list of TCP Checks with the list given in parameter for the specified Backend.',
      operationId: 'replaceAllTCPCheckBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TcpChecksSchema) } },
          description: 'All TCP Checks replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(TcpChecksSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a TCP Check list',
      tags: ['TCPCheck'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', TcpChecksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/tcp_checks/:index',
    describeRoute({
      description: 'Returns one TCP Check configuration by its index in the specified Backend.',
      operationId: 'getTCPCheckBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TcpCheckSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one TCP Check',
      tags: ['TCPCheck'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/tcp_checks/:index',
    describeRoute({
      description: 'Replaces a TCP Check configuration by its index in the specified Backend.',
      operationId: 'replaceTCPCheckBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TcpCheckSchema) } },
          description: 'TCP Check replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(TcpCheckSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a TCP Check',
      tags: ['TCPCheck'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', TcpCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/tcp_checks/:index',
    describeRoute({
      description: 'Adds a new TCP Check of the specified type in the specified Backend.',
      operationId: 'createTCPCheckBackend',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(TcpCheckSchema) } },
          description: 'TCP Check created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(TcpCheckSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new TCP Check',
      tags: ['TCPCheck'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', TcpCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/tcp_checks/:index',
    describeRoute({
      description: 'Deletes a TCP Check configuration by its index from the specified Backend.',
      operationId: 'deleteTCPCheckBackend',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'TCP Check deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a TCP Check',
      tags: ['TCPCheck'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/tcp_request_rules',
    describeRoute({
      description: 'Returns all TCP Request Rules that are configured in specified Backend.',
      operationId: 'getAllTCPRequestRuleBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TcpRequestRulesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all TCP Request Rules',
      tags: ['TCPRequestRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/tcp_request_rules',
    describeRoute({
      description:
        'Replaces a whole list of TCP Request Rules with the list given in parameter for the specified Backend.',
      operationId: 'replaceAllTCPRequestRuleBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TcpRequestRulesSchema) } },
          description: 'All TCP Request Rules replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(TcpRequestRulesSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a TCP Request Rule list',
      tags: ['TCPRequestRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', TcpRequestRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/tcp_request_rules/:index',
    describeRoute({
      description:
        'Returns one TCP Request Rule configuration by its index in the specified Backend.',
      operationId: 'getTCPRequestRuleBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TcpRequestRuleSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one TCP Request Rule',
      tags: ['TCPRequestRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/tcp_request_rules/:index',
    describeRoute({
      description:
        'Replaces a TCP Request Rule configuration by its index in the specified Backend.',
      operationId: 'replaceTCPRequestRuleBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TcpRequestRuleSchema) } },
          description: 'TCP Request Rule replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(TcpRequestRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a TCP Request Rule',
      tags: ['TCPRequestRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', TcpRequestRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/tcp_request_rules/:index',
    describeRoute({
      description: 'Adds a new TCP Request Rule of the specified type in the specified Backend.',
      operationId: 'createTCPRequestRuleBackend',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(TcpRequestRuleSchema) } },
          description: 'TCP Request Rule created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(TcpRequestRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new TCP Request Rule',
      tags: ['TCPRequestRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', TcpRequestRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/tcp_request_rules/:index',
    describeRoute({
      description:
        'Deletes a TCP Request Rule configuration by its index from the specified Backend.',
      operationId: 'deleteTCPRequestRuleBackend',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'TCP Request Rule deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a TCP Request Rule',
      tags: ['TCPRequestRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/tcp_response_rules',
    describeRoute({
      description: 'Returns all TCP Response Rules that are configured in specified Backend.',
      operationId: 'getAllTCPResponseRuleBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TcpResponseRulesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all TCP Response Rules',
      tags: ['TCPResponseRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/tcp_response_rules',
    describeRoute({
      description:
        'Replaces a whole list of TCP Response Rules with the list given in parameter for the specified Backend.',
      operationId: 'replaceAllTCPResponseRuleBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TcpResponseRulesSchema) } },
          description: 'All TCP Response Rules replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(TcpResponseRulesSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a TCP Response Rule list',
      tags: ['TCPResponseRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', TcpResponseRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/tcp_response_rules/:index',
    describeRoute({
      description:
        'Returns one TCP Response Rule configuration by its index in the specified Backend.',
      operationId: 'getTCPResponseRuleBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TcpResponseRuleSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one TCP Response Rule',
      tags: ['TCPResponseRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/tcp_response_rules/:index',
    describeRoute({
      description:
        'Replaces a TCP Response Rule configuration by its index in the specified Backend.',
      operationId: 'replaceTCPResponseRuleBackend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TcpResponseRuleSchema) } },
          description: 'TCP Response Rule replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(TcpResponseRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a TCP Response Rule',
      tags: ['TCPResponseRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', TcpResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/tcp_response_rules/:index',
    describeRoute({
      description: 'Adds a new TCP Response Rule of the specified type in the specified Backend.',
      operationId: 'createTCPResponseRuleBackend',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(TcpResponseRuleSchema) } },
          description: 'TCP Response Rule created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(TcpResponseRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new TCP Response Rule',
      tags: ['TCPResponseRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', TcpResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/tcp_response_rules/:index',
    describeRoute({
      description:
        'Deletes a TCP Response Rule configuration by its index from the specified Backend.',
      operationId: 'deleteTCPResponseRuleBackend',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'TCP Response Rule deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a TCP Response Rule',
      tags: ['TCPResponseRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/caches',
    describeRoute({
      description: 'Returns an array of all configured caches.',
      operationId: 'getCaches',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CachesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of caches',
      tags: ['Cache'],
    }),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/caches',
    describeRoute({
      description: 'Adds a new cache section to the configuration file.',
      operationId: 'createCache',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(CacheSchema) } },
          description: 'Cache created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(CacheSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a cache',
      tags: ['Cache'],
    }),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', CacheSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/caches/:name',
    describeRoute({
      description: 'Returns one cache section configuration by its name.',
      operationId: 'getCache',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CacheSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return a cache',
      tags: ['Cache'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/caches/:name',
    describeRoute({
      description: 'Replaces a cache configuration by its name.',
      operationId: 'replaceCache',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CacheSchema) } },
          description: 'Cache replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(CacheSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a cache',
      tags: ['Cache'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', CacheSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/caches/:name',
    describeRoute({
      description: 'Deletes a cache from the configuration by its name.',
      operationId: 'deleteCache',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Cache deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a cache',
      tags: ['Cache'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/crt_stores',
    describeRoute({
      description: 'Returns all crt stores that are configured.',
      operationId: 'getCrtStores',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CrtStoresSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of crt stores',
      tags: ['CrtStore'],
    }),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/crt_stores',
    describeRoute({
      description: 'Adds a new crt store to the configuration.',
      operationId: 'createCrtStore',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(CrtStoreSchema) } },
          description: 'Crt Store created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(CrtStoreSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new crt store',
      tags: ['CrtStore'],
    }),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    ),
    validator('json', CrtStoreSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/crt_stores/:crt_store/crt_loads',
    describeRoute({
      description: 'Returns all crt loads that are configured in the specified crt store.',
      operationId: 'getCrtLoads',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CrtLoadsSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of crt loads',
      tags: ['CrtLoad'],
    }),
    validator('param', v.object({ crt_store: v.string() })),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/crt_stores/:crt_store/crt_loads',
    describeRoute({
      description: 'Adds a new crt load to the specified crt store.',
      operationId: 'createCrtLoad',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(CrtLoadSchema) } },
          description: 'Crt Load created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(CrtLoadSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a crt load',
      tags: ['CrtLoad'],
    }),
    validator('param', v.object({ crt_store: v.string() })),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', CrtLoadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/crt_stores/:crt_store/crt_loads/:certificate',
    describeRoute({
      description:
        'Returns one crt load configuration by its certificate filename in the specified crt store.',
      operationId: 'getCrtLoad',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CrtLoadSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one crt load',
      tags: ['CrtLoad'],
    }),
    validator('param', v.object({ crt_store: v.string(), certificate: v.string() })),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/crt_stores/:crt_store/crt_loads/:certificate',
    describeRoute({
      description:
        'Replaces a crt load configuration by its certificate filename in the specified crt store.',
      operationId: 'replaceCrtLoad',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CrtLoadSchema) } },
          description: 'Crt Load replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(CrtLoadSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a crt load',
      tags: ['CrtLoad'],
    }),
    validator('param', v.object({ crt_store: v.string(), certificate: v.string() })),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', CrtLoadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/crt_stores/:crt_store/crt_loads/:certificate',
    describeRoute({
      description:
        'Deletes a crt load configuration by its certificate filename from the specified crt store.',
      operationId: 'deleteCrtLoad',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Crt Load deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a crt load',
      tags: ['CrtLoad'],
    }),
    validator('param', v.object({ crt_store: v.string(), certificate: v.string() })),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/crt_stores/:name',
    describeRoute({
      description: 'Returns one crt store configuration by its name.',
      operationId: 'getCrtStore',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CrtStoreSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one crt store',
      tags: ['CrtStore'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/crt_stores/:name',
    describeRoute({
      description: 'Replaces a crt store configuration by its name.',
      operationId: 'editCrtStore',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CrtStoreSchema) } },
          description: 'Crt Store replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(CrtStoreSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a crt store',
      tags: ['CrtStore'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    ),
    validator('json', CrtStoreSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/crt_stores/:name',
    describeRoute({
      description: 'Deletes a crt store configuration by its name.',
      operationId: 'deleteCrtStore',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Crt Store deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a crt store',
      tags: ['CrtStore'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults',
    describeRoute({
      description: 'Returns an array of all configured defaults sections.',
      operationId: 'getDefaultsSections',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DefaultsSectionsSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of defaults sections',
      tags: ['Defaults'],
    }),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults',
    describeRoute({
      deprecated: true,
      description: 'Adds a new defaults section to the configuration file.',
      operationId: 'createDefaultsSection',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(DefaultsSchema) } },
          description: 'Defaults section created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(DefaultsSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a defaults section',
      tags: ['Defaults'],
    }),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    ),
    validator('json', DefaultsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults',
    describeRoute({
      description: 'Adds a new defaults section to the configuration file.',
      operationId: 'addDefaultsSection',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(DefaultsSchema) } },
          description: 'Defaults section created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(DefaultsSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a defaults section',
      tags: ['Defaults'],
    }),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    ),
    validator('json', DefaultsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:name',
    describeRoute({
      description: 'Returns one defaults section configuration by its name.',
      operationId: 'getDefaultsSection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DefaultsSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return a defaults section',
      tags: ['Defaults'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:name',
    describeRoute({
      description: 'Replaces a defaults section configuration by its name.',
      operationId: 'replaceDefaultsSection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DefaultsSchema) } },
          description: 'Defaults section replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(DefaultsSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a defaults section',
      tags: ['Defaults'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    ),
    validator('json', DefaultsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:name',
    describeRoute({
      description: 'Deletes a defaults section from the configuration by its name.',
      operationId: 'deleteDefaultsSection',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Defaults section deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a defaults section',
      tags: ['Defaults'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/acls',
    describeRoute({
      description: 'Returns all ACL lines that are configured in specified Defaults.',
      operationId: 'getAllAclDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AclsSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all ACL lines',
      tags: ['ACL'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ acl_name: v.string(), transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/acls',
    describeRoute({
      description:
        'Replaces a whole list of ACLs with the list given in parameter for the specified Defaults.',
      operationId: 'replaceAllAclDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AclsSchema) } },
          description: 'All ACL lines replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(AclsSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace an ACL list',
      tags: ['ACL'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', AclsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/acls/:index',
    describeRoute({
      description: 'Returns one ACL line configuration by its index in the specified Defaults.',
      operationId: 'getAclDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AclSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one ACL line',
      tags: ['ACL'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/acls/:index',
    describeRoute({
      description: 'Replaces a ACL line configuration by its index in the specified Defaults.',
      operationId: 'replaceAclDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AclSchema) } },
          description: 'ACL line replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(AclSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a ACL line',
      tags: ['ACL'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', AclSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/acls/:index',
    describeRoute({
      description: 'Adds a new ACL line of the specified type in the specified Defaults.',
      operationId: 'createAclDefaults',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AclSchema) } },
          description: 'ACL line created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(AclSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new ACL line',
      tags: ['ACL'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', AclSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/acls/:index',
    describeRoute({
      description: 'Deletes a ACL line configuration by its index from the specified Defaults.',
      operationId: 'deleteAclDefaults',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'ACL line deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a ACL line',
      tags: ['ACL'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/filter_configs',
    describeRoute({
      description: 'Returns all Filter Configs that are configured in specified Defaults.',
      operationId: 'getAllFilterConfigDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterConfigsSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all Filter Configs',
      tags: ['FilterConfig'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/filter_configs',
    describeRoute({
      description: 'Replaces a whole list of Filter Configs with the list given in parameter',
      operationId: 'replaceAllFilterConfigDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterConfigsSchema) } },
          description: 'All Filter Config lines replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(FilterConfigsSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Filter Config list',
      tags: ['FilterConfig'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', FilterConfigsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/filter_configs/:index',
    describeRoute({
      description:
        "Returns one Filter Config configuration by it's index in the specified Defaults.",
      operationId: 'getFilterConfigDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterConfigSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one Filter Config',
      tags: ['FilterConfig'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/filter_configs/:index',
    describeRoute({
      description:
        "Replaces a Filter Config configuration by it's index in the specified Defaults.",
      operationId: 'replaceFilterConfigDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterConfigSchema) } },
          description: 'Filter Config replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(FilterConfigSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Filter Config',
      tags: ['FilterConfig'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', FilterConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/filter_configs/:index',
    describeRoute({
      description: 'Adds a new Filter Config of the specified class in the specified Defaults.',
      operationId: 'createFilterConfigDefaults',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(FilterConfigSchema) } },
          description: 'Filter Config created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(FilterConfigSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new Filter Config',
      tags: ['FilterConfig'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', FilterConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/filter_configs/:index',
    describeRoute({
      description:
        "Deletes a Filter Config configuration by it's index from the specified Defaults.",
      operationId: 'deleteFilterConfigDefaults',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Filter Config deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a Filter Config',
      tags: ['FilterConfig'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/filter_rules',
    describeRoute({
      description: 'Returns all Filter Rules that are configured in specified Defaults.',
      operationId: 'getAllFilterRuleDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterRulesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all Filter Rules',
      tags: ['FilterRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/filter_rules',
    describeRoute({
      description: 'Replaces a whole list of Filter Rules with the list given in parameter',
      operationId: 'replaceAllFilterRuleDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterRulesSchema) } },
          description: 'All Filter Rule lines replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(FilterRulesSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Filter Rule list',
      tags: ['FilterRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', FilterRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/filter_rules/:index',
    describeRoute({
      description: "Returns one Filter Rule configuration by it's index in the specified Defaults.",
      operationId: 'getFilterRuleDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterRuleSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one Filter Rule',
      tags: ['FilterRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/filter_rules/:index',
    describeRoute({
      description: "Replaces a Filter Rule configuration by it's index in the specified Defaults.",
      operationId: 'replaceFilterRuleDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterRuleSchema) } },
          description: 'Filter Rule replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(FilterRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Filter Rule',
      tags: ['FilterRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', FilterRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/filter_rules/:index',
    describeRoute({
      description: 'Adds a new Filter Rule in the specified Defaults.',
      operationId: 'createFilterRuleDefaults',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(FilterRuleSchema) } },
          description: 'Filter Rule created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(FilterRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new Filter Rule',
      tags: ['FilterRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', FilterRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/filter_rules/:index',
    describeRoute({
      description: "Deletes a Filter Rule configuration by it's index from the specified Defaults.",
      operationId: 'deleteFilterRuleDefaults',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Filter Rule deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a Filter Rule',
      tags: ['FilterRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/filter_sequences',
    describeRoute({
      description: 'Returns all Filter Sequences that are configured in specified Defaults.',
      operationId: 'getAllFilterSequenceDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterSequencesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all Filter Sequences',
      tags: ['FilterSequence'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/filter_sequences',
    describeRoute({
      description: 'Replaces a whole list of Filter Sequences with the list given in parameter',
      operationId: 'replaceAllFilterSequenceDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterSequencesSchema) } },
          description: 'All Filter Sequence lines replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(FilterSequencesSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Filter Sequence list',
      tags: ['FilterSequence'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', FilterSequencesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/filter_sequences/:index',
    describeRoute({
      description:
        "Returns one Filter Sequence configuration by it's index in the specified Defaults.",
      operationId: 'getFilterSequenceDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterSequenceSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one Filter Sequence',
      tags: ['FilterSequence'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/filter_sequences/:index',
    describeRoute({
      description:
        "Replaces a Filter Sequence configuration by it's index in the specified Defaults.",
      operationId: 'replaceFilterSequenceDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterSequenceSchema) } },
          description: 'Filter Sequence replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(FilterSequenceSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Filter Sequence',
      tags: ['FilterSequence'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', FilterSequenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/filter_sequences/:index',
    describeRoute({
      description: 'Adds a new Filter Sequence in the specified Defaults.',
      operationId: 'createFilterSequenceDefaults',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(FilterSequenceSchema) } },
          description: 'Filter Sequence created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(FilterSequenceSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new Filter Sequence',
      tags: ['FilterSequence'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', FilterSequenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/filter_sequences/:index',
    describeRoute({
      description:
        "Deletes a Filter Sequence configuration by it's index from the specified Defaults.",
      operationId: 'deleteFilterSequenceDefaults',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Filter Sequence deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a Filter Sequence',
      tags: ['FilterSequence'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/http_after_response_rules',
    describeRoute({
      description:
        'Returns all HTTP After Response Rules that are configured in specified Defaults.',
      operationId: 'getAllHTTPAfterResponseRuleDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpAfterResponseRulesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all HTTP After Response Rules',
      tags: ['HTTPAfterResponseRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_after_response_rules',
    describeRoute({
      description:
        'Replaces a whole list of HTTP After Response Rules with the list given in parameter for the specified Defaults.',
      operationId: 'replaceAllHTTPAfterResponseRuleDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpAfterResponseRulesSchema) } },
          description: 'All HTTP After Response Rules replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpAfterResponseRulesSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace an HTTP After Response Rule list',
      tags: ['HTTPAfterResponseRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpAfterResponseRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/http_after_response_rules/:index',
    describeRoute({
      description:
        'Returns one HTTP After Response Rule configuration by its index in the specified Defaults.',
      operationId: 'getHTTPAfterResponseRuleDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpAfterResponseRuleSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one HTTP After Response Rule',
      tags: ['HTTPAfterResponseRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_after_response_rules/:index',
    describeRoute({
      description:
        'Replaces a HTTP After Response Rule configuration by its index in the specified Defaults.',
      operationId: 'replaceHTTPAfterResponseRuleDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpAfterResponseRuleSchema) } },
          description: 'HTTP After Response Rule replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpAfterResponseRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a HTTP After Response Rule',
      tags: ['HTTPAfterResponseRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpAfterResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/http_after_response_rules/:index',
    describeRoute({
      description:
        'Adds a new HTTP After Response Rule of the specified type in the specified Defaults.',
      operationId: 'createHTTPAfterResponseRuleDefaults',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(HttpAfterResponseRuleSchema) } },
          description: 'HTTP After Response Rule created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpAfterResponseRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new HTTP After Response Rule',
      tags: ['HTTPAfterResponseRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpAfterResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/http_after_response_rules/:index',
    describeRoute({
      description:
        'Deletes a HTTP After Response Rule configuration by its index from the specified Defaults.',
      operationId: 'deleteHTTPAfterResponseRuleDefaults',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'HTTP After Response Rule deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a HTTP After Response Rule',
      tags: ['HTTPAfterResponseRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/http_checks',
    describeRoute({
      description: 'Returns all HTTP Checks that are configured in specified Defaults.',
      operationId: 'getAllHTTPCheckDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpChecksSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all HTTP Checks',
      tags: ['HTTPCheck'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_checks',
    describeRoute({
      description:
        'Replaces a whole list of HTTP Checks with the list given in parameter for the specified Defaults.',
      operationId: 'replaceAllHTTPCheckDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpChecksSchema) } },
          description: 'All HTTP Checks replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpChecksSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace an HTTP Check list',
      tags: ['HTTPCheck'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpChecksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/http_checks/:index',
    describeRoute({
      description: 'Returns one HTTP Check configuration by its index in the specified Defaults.',
      operationId: 'getHTTPCheckDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpCheckSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one HTTP Check',
      tags: ['HTTPCheck'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_checks/:index',
    describeRoute({
      description: 'Replaces a HTTP Check configuration by its index in the specified Defaults.',
      operationId: 'replaceHTTPCheckDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpCheckSchema) } },
          description: 'HTTP Check replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpCheckSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a HTTP Check',
      tags: ['HTTPCheck'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/http_checks/:index',
    describeRoute({
      description: 'Adds a new HTTP Check of the specified type in the specified Defaults.',
      operationId: 'createHTTPCheckDefaults',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(HttpCheckSchema) } },
          description: 'HTTP Check created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpCheckSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new HTTP Check',
      tags: ['HTTPCheck'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/http_checks/:index',
    describeRoute({
      description: 'Deletes a HTTP Check configuration by its index from the specified Defaults.',
      operationId: 'deleteHTTPCheckDefaults',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'HTTP Check deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a HTTP Check',
      tags: ['HTTPCheck'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/http_error_rules',
    describeRoute({
      description: 'Returns all HTTP Error Rules that are configured in specified Defaults.',
      operationId: 'getAllHTTPErrorRuleDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpErrorRulesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all HTTP Error Rules',
      tags: ['HTTPErrorRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_error_rules',
    describeRoute({
      description:
        'Replaces a whole list of HTTP Error Rules with the list given in parameter for the specified Defaults.',
      operationId: 'replaceAllHTTPErrorRuleDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpErrorRulesSchema) } },
          description: 'All HTTP Error Rules replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpErrorRulesSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace an HTTP Error Rule list',
      tags: ['HTTPErrorRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpErrorRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/http_error_rules/:index',
    describeRoute({
      description:
        'Returns one HTTP Error Rule configuration by its index in the specified Defaults.',
      operationId: 'getHTTPErrorRuleDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpErrorRuleSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one HTTP Error Rule',
      tags: ['HTTPErrorRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_error_rules/:index',
    describeRoute({
      description:
        'Replaces a HTTP Error Rule configuration by its index in the specified Defaults.',
      operationId: 'replaceHTTPErrorRuleDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpErrorRuleSchema) } },
          description: 'HTTP Error Rule replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpErrorRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a HTTP Error Rule',
      tags: ['HTTPErrorRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpErrorRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/http_error_rules/:index',
    describeRoute({
      description: 'Adds a new HTTP Error Rule of the specified type in the specified Defaults.',
      operationId: 'createHTTPErrorRuleDefaults',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(HttpErrorRuleSchema) } },
          description: 'HTTP Error Rule created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpErrorRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new HTTP Error Rule',
      tags: ['HTTPErrorRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpErrorRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/http_error_rules/:index',
    describeRoute({
      description:
        'Deletes a HTTP Error Rule configuration by its index from the specified Defaults.',
      operationId: 'deleteHTTPErrorRuleDefaults',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'HTTP Error Rule deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a HTTP Error Rule',
      tags: ['HTTPErrorRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/http_request_rules',
    describeRoute({
      description: 'Returns all HTTP Request Rules that are configured in specified Defaults.',
      operationId: 'getAllHTTPRequestRuleDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpRequestRulesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all HTTP Request Rules',
      tags: ['HTTPRequestRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_request_rules',
    describeRoute({
      description:
        'Replaces a whole list of HTTP Request Rules with the list given in parameter for the specified Defaults.',
      operationId: 'replaceAllHTTPRequestRuleDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpRequestRulesSchema) } },
          description: 'All HTTP Request Rules replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpRequestRulesSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace an HTTP Request Rule list',
      tags: ['HTTPRequestRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpRequestRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/http_request_rules/:index',
    describeRoute({
      description:
        'Returns one HTTP Request Rule configuration by its index in the specified Defaults.',
      operationId: 'getHTTPRequestRuleDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpRequestRuleSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one HTTP Request Rule',
      tags: ['HTTPRequestRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_request_rules/:index',
    describeRoute({
      description:
        'Replaces a HTTP Request Rule configuration by its index in the specified Defaults.',
      operationId: 'replaceHTTPRequestRuleDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpRequestRuleSchema) } },
          description: 'HTTP Request Rule replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpRequestRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a HTTP Request Rule',
      tags: ['HTTPRequestRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpRequestRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/http_request_rules/:index',
    describeRoute({
      description: 'Adds a new HTTP Request Rule of the specified type in the specified Defaults.',
      operationId: 'createHTTPRequestRuleDefaults',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(HttpRequestRuleSchema) } },
          description: 'HTTP Request Rule created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpRequestRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new HTTP Request Rule',
      tags: ['HTTPRequestRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpRequestRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/http_request_rules/:index',
    describeRoute({
      description:
        'Deletes a HTTP Request Rule configuration by its index from the specified Defaults.',
      operationId: 'deleteHTTPRequestRuleDefaults',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'HTTP Request Rule deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a HTTP Request Rule',
      tags: ['HTTPRequestRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/http_response_rules',
    describeRoute({
      description: 'Returns all HTTP Response Rules that are configured in specified Defaults.',
      operationId: 'getAllHTTPResponseRuleDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpResponseRulesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all HTTP Response Rules',
      tags: ['HTTPResponseRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_response_rules',
    describeRoute({
      description:
        'Replaces a whole list of HTTP Response Rules with the list given in parameter for the specified Defaults.',
      operationId: 'replaceAllHTTPResponseRuleDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpResponseRulesSchema) } },
          description: 'All HTTP Response Rules replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpResponseRulesSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace an HTTP Response Rule list',
      tags: ['HTTPResponseRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpResponseRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/http_response_rules/:index',
    describeRoute({
      description:
        'Returns one HTTP Response Rule configuration by its index in the specified Defaults.',
      operationId: 'getHTTPResponseRuleDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpResponseRuleSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one HTTP Response Rule',
      tags: ['HTTPResponseRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_response_rules/:index',
    describeRoute({
      description:
        'Replaces a HTTP Response Rule configuration by its index in the specified Defaults.',
      operationId: 'replaceHTTPResponseRuleDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpResponseRuleSchema) } },
          description: 'HTTP Response Rule replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpResponseRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a HTTP Response Rule',
      tags: ['HTTPResponseRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/http_response_rules/:index',
    describeRoute({
      description: 'Adds a new HTTP Response Rule of the specified type in the specified Defaults.',
      operationId: 'createHTTPResponseRuleDefaults',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(HttpResponseRuleSchema) } },
          description: 'HTTP Response Rule created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpResponseRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new HTTP Response Rule',
      tags: ['HTTPResponseRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/http_response_rules/:index',
    describeRoute({
      description:
        'Deletes a HTTP Response Rule configuration by its index from the specified Defaults.',
      operationId: 'deleteHTTPResponseRuleDefaults',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'HTTP Response Rule deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a HTTP Response Rule',
      tags: ['HTTPResponseRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/log_targets',
    describeRoute({
      description: 'Returns all Log Targets that are configured in specified Defaults.',
      operationId: 'getAllLogTargetDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LogTargetsSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all Log Targets',
      tags: ['LogTarget'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/log_targets',
    describeRoute({
      description:
        'Replaces a whole list of Log Targets with the list given in parameter for the specified Defaults.',
      operationId: 'replaceAllLogTargetDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LogTargetsSchema) } },
          description: 'All Log Targets replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(LogTargetsSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Log Target list',
      tags: ['LogTarget'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', LogTargetsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/log_targets/:index',
    describeRoute({
      description: 'Returns one Log Target configuration by its index in the specified Defaults.',
      operationId: 'getLogTargetDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LogTargetSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one Log Target',
      tags: ['LogTarget'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/log_targets/:index',
    describeRoute({
      description: 'Replaces a Log Target configuration by its index in the specified Defaults.',
      operationId: 'replaceLogTargetDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LogTargetSchema) } },
          description: 'Log Target replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(LogTargetSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Log Target',
      tags: ['LogTarget'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/log_targets/:index',
    describeRoute({
      description: 'Adds a new Log Target of the specified type in the specified Defaults.',
      operationId: 'createLogTargetDefaults',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LogTargetSchema) } },
          description: 'Log Target created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(LogTargetSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new Log Target',
      tags: ['LogTarget'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/log_targets/:index',
    describeRoute({
      description: 'Deletes a Log Target configuration by its index from the specified Defaults.',
      operationId: 'deleteLogTargetDefaults',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Log Target deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a Log Target',
      tags: ['LogTarget'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/quic_initial_rules',
    describeRoute({
      description: 'Returns all QUIC Initial Rules that are configured in specified Defaults.',
      operationId: 'getAllQUICInitialRuleDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(QuicInitialRulesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all QUIC Initial Rules',
      tags: ['QUICInitialRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/quic_initial_rules',
    describeRoute({
      description:
        'Replaces a whole list of QUIC Initial Rules with the list given in parameter for the specified Defaults.',
      operationId: 'replaceAllQUICInitialRuleDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(QuicInitialRulesSchema) } },
          description: 'All QUIC Initial Rules replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(QuicInitialRulesSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a QUIC Initial Rule list',
      tags: ['QUICInitialRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', QuicInitialRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/quic_initial_rules/:index',
    describeRoute({
      description:
        'Returns one QUIC Initial Rule configuration by its index in the specified Defaults.',
      operationId: 'getQUICInitialRuleDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(QuicInitialRuleSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one QUIC Initial Rule',
      tags: ['QUICInitialRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/quic_initial_rules/:index',
    describeRoute({
      description:
        'Replaces a QUIC Initial Rule configuration by its index in the specified Defaults.',
      operationId: 'replaceQUICInitialRuleDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(QuicInitialRuleSchema) } },
          description: 'QUIC Initial Rule replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(QuicInitialRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a QUIC Initial Rule',
      tags: ['QUICInitialRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', QuicInitialRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/quic_initial_rules/:index',
    describeRoute({
      description: 'Adds a new QUIC Initial Rule of the specified type in the specified Defaults.',
      operationId: 'createQUICInitialRuleDefaults',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(QuicInitialRuleSchema) } },
          description: 'QUIC Initial Rule created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(QuicInitialRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new QUIC Initial Rule',
      tags: ['QUICInitialRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', QuicInitialRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/quic_initial_rules/:index',
    describeRoute({
      description:
        'Deletes a QUIC Initial Rule configuration by its index from the specified Defaults.',
      operationId: 'deleteQUICInitialRuleDefaults',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'QUIC Initial Rule deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a QUIC Initial Rule',
      tags: ['QUICInitialRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_checks',
    describeRoute({
      description: 'Returns all TCP Checks that are configured in specified Defaults.',
      operationId: 'getAllTCPCheckDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TcpChecksSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all TCP Checks',
      tags: ['TCPCheck'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_checks',
    describeRoute({
      description:
        'Replaces a whole list of TCP Checks with the list given in parameter for the specified Defaults.',
      operationId: 'replaceAllTCPCheckDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TcpChecksSchema) } },
          description: 'All TCP Checks replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(TcpChecksSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a TCP Check list',
      tags: ['TCPCheck'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', TcpChecksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_checks/:index',
    describeRoute({
      description: 'Returns one TCP Check configuration by its index in the specified Defaults.',
      operationId: 'getTCPCheckDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TcpCheckSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one TCP Check',
      tags: ['TCPCheck'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_checks/:index',
    describeRoute({
      description: 'Replaces a TCP Check configuration by its index in the specified Defaults.',
      operationId: 'replaceTCPCheckDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TcpCheckSchema) } },
          description: 'TCP Check replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(TcpCheckSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a TCP Check',
      tags: ['TCPCheck'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', TcpCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_checks/:index',
    describeRoute({
      description: 'Adds a new TCP Check of the specified type in the specified Defaults.',
      operationId: 'createTCPCheckDefaults',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(TcpCheckSchema) } },
          description: 'TCP Check created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(TcpCheckSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new TCP Check',
      tags: ['TCPCheck'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', TcpCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_checks/:index',
    describeRoute({
      description: 'Deletes a TCP Check configuration by its index from the specified Defaults.',
      operationId: 'deleteTCPCheckDefaults',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'TCP Check deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a TCP Check',
      tags: ['TCPCheck'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_request_rules',
    describeRoute({
      description: 'Returns all TCP Request Rules that are configured in specified Defaults.',
      operationId: 'getAllTCPRequestRuleDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TcpRequestRulesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all TCP Request Rules',
      tags: ['TCPRequestRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_request_rules',
    describeRoute({
      description:
        'Replaces a whole list of TCP Request Rules with the list given in parameter for the specified Defaults.',
      operationId: 'replaceAllTCPRequestRuleDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TcpRequestRulesSchema) } },
          description: 'All TCP Request Rules replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(TcpRequestRulesSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a TCP Request Rule list',
      tags: ['TCPRequestRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', TcpRequestRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_request_rules/:index',
    describeRoute({
      description:
        'Returns one TCP Request Rule configuration by its index in the specified Defaults.',
      operationId: 'getTCPRequestRuleDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TcpRequestRuleSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one TCP Request Rule',
      tags: ['TCPRequestRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_request_rules/:index',
    describeRoute({
      description:
        'Replaces a TCP Request Rule configuration by its index in the specified Defaults.',
      operationId: 'replaceTCPRequestRuleDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TcpRequestRuleSchema) } },
          description: 'TCP Request Rule replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(TcpRequestRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a TCP Request Rule',
      tags: ['TCPRequestRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', TcpRequestRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_request_rules/:index',
    describeRoute({
      description: 'Adds a new TCP Request Rule of the specified type in the specified Defaults.',
      operationId: 'createTCPRequestRuleDefaults',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(TcpRequestRuleSchema) } },
          description: 'TCP Request Rule created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(TcpRequestRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new TCP Request Rule',
      tags: ['TCPRequestRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', TcpRequestRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_request_rules/:index',
    describeRoute({
      description:
        'Deletes a TCP Request Rule configuration by its index from the specified Defaults.',
      operationId: 'deleteTCPRequestRuleDefaults',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'TCP Request Rule deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a TCP Request Rule',
      tags: ['TCPRequestRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_response_rules',
    describeRoute({
      description: 'Returns all TCP Response Rules that are configured in specified Defaults.',
      operationId: 'getAllTCPResponseRuleDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TcpResponseRulesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all TCP Response Rules',
      tags: ['TCPResponseRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_response_rules',
    describeRoute({
      description:
        'Replaces a whole list of TCP Response Rules with the list given in parameter for the specified Defaults.',
      operationId: 'replaceAllTCPResponseRuleDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TcpResponseRulesSchema) } },
          description: 'All TCP Response Rules replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(TcpResponseRulesSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a TCP Response Rule list',
      tags: ['TCPResponseRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', TcpResponseRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_response_rules/:index',
    describeRoute({
      description:
        'Returns one TCP Response Rule configuration by its index in the specified Defaults.',
      operationId: 'getTCPResponseRuleDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TcpResponseRuleSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one TCP Response Rule',
      tags: ['TCPResponseRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_response_rules/:index',
    describeRoute({
      description:
        'Replaces a TCP Response Rule configuration by its index in the specified Defaults.',
      operationId: 'replaceTCPResponseRuleDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TcpResponseRuleSchema) } },
          description: 'TCP Response Rule replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(TcpResponseRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a TCP Response Rule',
      tags: ['TCPResponseRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', TcpResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_response_rules/:index',
    describeRoute({
      description: 'Adds a new TCP Response Rule of the specified type in the specified Defaults.',
      operationId: 'createTCPResponseRuleDefaults',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(TcpResponseRuleSchema) } },
          description: 'TCP Response Rule created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(TcpResponseRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new TCP Response Rule',
      tags: ['TCPResponseRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', TcpResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_response_rules/:index',
    describeRoute({
      description:
        'Deletes a TCP Response Rule configuration by its index from the specified Defaults.',
      operationId: 'deleteTCPResponseRuleDefaults',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'TCP Response Rule deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a TCP Response Rule',
      tags: ['TCPResponseRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/fcgi_apps',
    describeRoute({
      description: 'Returns an array of all configured FCGI applications.',
      operationId: 'getFCGIApps',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FcgiAppsSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of FCGI apps',
      tags: ['FCGIApp'],
    }),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/fcgi_apps',
    describeRoute({
      description: 'Adds a new FCGI application to the configuration file.',
      operationId: 'createFCGIApp',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(FcgiAppSchema) } },
          description: 'FCGI app created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(FcgiAppSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add an FCGI app',
      tags: ['FCGIApp'],
    }),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    ),
    validator('json', FcgiAppSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/fcgi_apps/:name',
    describeRoute({
      description: 'Returns one FCGI application configuration by its name.',
      operationId: 'getFCGIApp',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FcgiAppSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return a FCGI app',
      tags: ['FCGIApp'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/fcgi_apps/:name',
    describeRoute({
      description: 'Replaces a FCGI application configuration by its name.',
      operationId: 'replaceFCGIApp',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FcgiAppSchema) } },
          description: 'FCGI app replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(FcgiAppSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a FCGI app',
      tags: ['FCGIApp'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    ),
    validator('json', FcgiAppSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/fcgi_apps/:name',
    describeRoute({
      description: 'Deletes a FCGI application from the configuration by its name.',
      operationId: 'deleteFCGIApp',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'FCGI app deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete an FCGI app',
      tags: ['FCGIApp'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/fcgi_apps/:parent_name/acls',
    describeRoute({
      description: 'Returns all ACL lines that are configured in specified FCGIApp.',
      operationId: 'getAllAclFCGIApp',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AclsSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all ACL lines',
      tags: ['ACL'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ acl_name: v.string(), transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/fcgi_apps/:parent_name/acls',
    describeRoute({
      description:
        'Replaces a whole list of ACLs with the list given in parameter for the specified FCGIApp.',
      operationId: 'replaceAllAclFCGIApp',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AclsSchema) } },
          description: 'All ACL lines replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(AclsSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace an ACL list',
      tags: ['ACL'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', AclsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/fcgi_apps/:parent_name/acls/:index',
    describeRoute({
      description: 'Returns one ACL line configuration by its index in the specified FCGIApp.',
      operationId: 'getAclFCGIApp',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AclSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one ACL line',
      tags: ['ACL'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/fcgi_apps/:parent_name/acls/:index',
    describeRoute({
      description: 'Replaces a ACL line configuration by its index in the specified FCGIApp.',
      operationId: 'replaceAclFCGIApp',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AclSchema) } },
          description: 'ACL line replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(AclSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a ACL line',
      tags: ['ACL'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', AclSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/fcgi_apps/:parent_name/acls/:index',
    describeRoute({
      description: 'Adds a new ACL line of the specified type in the specified FCGIApp.',
      operationId: 'createAclFCGIApp',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AclSchema) } },
          description: 'ACL line created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(AclSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new ACL line',
      tags: ['ACL'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', AclSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/fcgi_apps/:parent_name/acls/:index',
    describeRoute({
      description: 'Deletes a ACL line configuration by its index from the specified FCGIApp.',
      operationId: 'deleteAclFCGIApp',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'ACL line deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a ACL line',
      tags: ['ACL'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends',
    describeRoute({
      description: 'Returns an array of all configured frontends.',
      operationId: 'getFrontends',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FrontendsSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of frontends',
      tags: ['Frontend'],
    }),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends',
    describeRoute({
      description: 'Adds a new frontend to the configuration file.',
      operationId: 'createFrontend',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(FrontendSchema) } },
          description: 'Frontend created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(FrontendSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a frontend',
      tags: ['Frontend'],
    }),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    ),
    validator('json', FrontendSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:name',
    describeRoute({
      description: 'Returns one frontend configuration by its name.',
      operationId: 'getFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FrontendSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return a frontend',
      tags: ['Frontend'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:name',
    describeRoute({
      description: 'Replaces a frontend configuration by its name.',
      operationId: 'replaceFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FrontendSchema) } },
          description: 'Frontend replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(FrontendSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a frontend',
      tags: ['Frontend'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    ),
    validator('json', FrontendSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:name',
    describeRoute({
      description: 'Deletes a frontend from the configuration by its name.',
      operationId: 'deleteFrontend',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Frontend deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a frontend',
      tags: ['Frontend'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/acls',
    describeRoute({
      description: 'Returns all ACL lines that are configured in specified Frontend.',
      operationId: 'getAllAclFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AclsSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all ACL lines',
      tags: ['ACL'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ acl_name: v.string(), transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/acls',
    describeRoute({
      description:
        'Replaces a whole list of ACLs with the list given in parameter for the specified Frontend.',
      operationId: 'replaceAllAclFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AclsSchema) } },
          description: 'All ACL lines replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(AclsSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace an ACL list',
      tags: ['ACL'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', AclsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/acls/:index',
    describeRoute({
      description: 'Returns one ACL line configuration by its index in the specified Frontend.',
      operationId: 'getAclFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AclSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one ACL line',
      tags: ['ACL'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/acls/:index',
    describeRoute({
      description: 'Replaces a ACL line configuration by its index in the specified Frontend.',
      operationId: 'replaceAclFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AclSchema) } },
          description: 'ACL line replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(AclSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a ACL line',
      tags: ['ACL'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', AclSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/acls/:index',
    describeRoute({
      description: 'Adds a new ACL line of the specified type in the specified Frontend.',
      operationId: 'createAclFrontend',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AclSchema) } },
          description: 'ACL line created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(AclSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new ACL line',
      tags: ['ACL'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', AclSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/acls/:index',
    describeRoute({
      description: 'Deletes a ACL line configuration by its index from the specified Frontend.',
      operationId: 'deleteAclFrontend',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'ACL line deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a ACL line',
      tags: ['ACL'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/backend_switching_rules',
    describeRoute({
      description: 'Returns all Backend Switching Rules that are configured in specified frontend.',
      operationId: 'getBackendSwitchingRules',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BackendSwitchingRulesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all Backend Switching Rules',
      tags: ['BackendSwitchingRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/backend_switching_rules',
    describeRoute({
      description:
        'Replaces a whole list of Backend Switching Rules with the list given in parameter for the specified frontend.',
      operationId: 'replaceBackendSwitchingRules',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BackendSwitchingRulesSchema) } },
          description: 'All Backend Switching Rules replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(BackendSwitchingRulesSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Backend Switching Rule list',
      tags: ['BackendSwitchingRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', BackendSwitchingRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/backend_switching_rules/:index',
    describeRoute({
      description:
        'Returns one Backend Switching Rule configuration by its index in the specified frontend.',
      operationId: 'getBackendSwitchingRule',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BackendSwitchingRuleSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one Backend Switching Rule',
      tags: ['BackendSwitchingRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/backend_switching_rules/:index',
    describeRoute({
      description:
        'Replaces a Backend Switching Rule configuration by its index in the specified frontend.',
      operationId: 'replaceBackendSwitchingRule',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BackendSwitchingRuleSchema) } },
          description: 'Backend Switching Rule replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(BackendSwitchingRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Backend Switching Rule',
      tags: ['BackendSwitchingRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', BackendSwitchingRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/backend_switching_rules/:index',
    describeRoute({
      description: 'Adds a new Backend Switching Rule in the specified frontend.',
      operationId: 'createBackendSwitchingRule',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(BackendSwitchingRuleSchema) } },
          description: 'Backend Switching Rule created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(BackendSwitchingRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new Backend Switching Rule',
      tags: ['BackendSwitchingRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', BackendSwitchingRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/backend_switching_rules/:index',
    describeRoute({
      description:
        'Deletes a Backend Switching Rule configuration by its index from the specified frontend.',
      operationId: 'deleteBackendSwitchingRule',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Backend Switching Rule deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a Backend Switching Rule',
      tags: ['BackendSwitchingRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/binds',
    describeRoute({
      description: 'Returns all binds that are configured in specified Frontend.',
      operationId: 'getAllBindFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BindsSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of binds',
      tags: ['Bind'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/binds',
    describeRoute({
      description: 'Adds a new bind in the specified Frontend.',
      operationId: 'createBindFrontend',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(BindSchema) } },
          description: 'Bind created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(BindSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new bind',
      tags: ['Bind'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', BindSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/binds/:name',
    describeRoute({
      description: 'Returns one bind configuration by its name in the specified Frontend.',
      operationId: 'getBindFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BindSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one bind',
      tags: ['Bind'],
    }),
    validator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/binds/:name',
    describeRoute({
      description: 'Replaces a bind configuration by its name in the specified Frontend.',
      operationId: 'replaceBindFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BindSchema) } },
          description: 'Bind replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(BindSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a bind',
      tags: ['Bind'],
    }),
    validator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', BindSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/binds/:name',
    describeRoute({
      description: 'Deletes a bind configuration by its name from the specified Frontend.',
      operationId: 'deleteBindFrontend',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Bind deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a bind',
      tags: ['Bind'],
    }),
    validator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/captures',
    describeRoute({
      description: 'Returns all Declare Captures that are configured in specified frontend.',
      operationId: 'getDeclareCaptures',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CapturesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all Declare Captures',
      tags: ['DeclareCapture'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/captures',
    describeRoute({
      description:
        'Replaces a whole list of Declare Captures with the list given in parameter for the specified frontend.',
      operationId: 'replaceDeclareCaptures',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CapturesSchema) } },
          description: 'All Declare Captures replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(CapturesSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Declare Capture list',
      tags: ['DeclareCapture'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', CapturesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/captures/:index',
    describeRoute({
      description:
        'Returns one Declare Capture configuration by its index in the specified frontend.',
      operationId: 'getDeclareCapture',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CaptureSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one Declare Capture',
      tags: ['DeclareCapture'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/captures/:index',
    describeRoute({
      description:
        'Replaces a Declare Capture configuration by its index in the specified frontend.',
      operationId: 'replaceDeclareCapture',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CaptureSchema) } },
          description: 'Declare Capture replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(CaptureSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Declare Capture',
      tags: ['DeclareCapture'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', CaptureSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/captures/:index',
    describeRoute({
      description: 'Adds a new Declare Capture in the specified frontend.',
      operationId: 'createDeclareCapture',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(CaptureSchema) } },
          description: 'Declare Capture created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(CaptureSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new Declare Capture',
      tags: ['DeclareCapture'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', CaptureSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/captures/:index',
    describeRoute({
      description:
        'Deletes a Declare Capture configuration by its index from the specified frontend.',
      operationId: 'deleteDeclareCapture',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Declare Capture deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a Declare Capture',
      tags: ['DeclareCapture'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/filter_configs',
    describeRoute({
      description: 'Returns all Filter Configs that are configured in specified Frontend.',
      operationId: 'getAllFilterConfigFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterConfigsSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all Filter Configs',
      tags: ['FilterConfig'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/filter_configs',
    describeRoute({
      description: 'Replaces a whole list of Filter Configs with the list given in parameter',
      operationId: 'replaceAllFilterConfigFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterConfigsSchema) } },
          description: 'All Filter Config lines replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(FilterConfigsSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Filter Config list',
      tags: ['FilterConfig'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', FilterConfigsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/filter_configs/:index',
    describeRoute({
      description:
        "Returns one Filter Config configuration by it's index in the specified Frontend.",
      operationId: 'getFilterConfigFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterConfigSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one Filter Config',
      tags: ['FilterConfig'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/filter_configs/:index',
    describeRoute({
      description:
        "Replaces a Filter Config configuration by it's index in the specified Frontend.",
      operationId: 'replaceFilterConfigFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterConfigSchema) } },
          description: 'Filter Config replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(FilterConfigSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Filter Config',
      tags: ['FilterConfig'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', FilterConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/filter_configs/:index',
    describeRoute({
      description: 'Adds a new Filter Config of the specified class in the specified Frontend.',
      operationId: 'createFilterConfigFrontend',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(FilterConfigSchema) } },
          description: 'Filter Config created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(FilterConfigSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new Filter Config',
      tags: ['FilterConfig'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', FilterConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/filter_configs/:index',
    describeRoute({
      description:
        "Deletes a Filter Config configuration by it's index from the specified Frontend.",
      operationId: 'deleteFilterConfigFrontend',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Filter Config deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a Filter Config',
      tags: ['FilterConfig'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/filter_rules',
    describeRoute({
      description: 'Returns all Filter Rules that are configured in specified Frontend.',
      operationId: 'getAllFilterRuleFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterRulesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all Filter Rules',
      tags: ['FilterRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/filter_rules',
    describeRoute({
      description: 'Replaces a whole list of Filter Rules with the list given in parameter',
      operationId: 'replaceAllFilterRuleFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterRulesSchema) } },
          description: 'All Filter Rule lines replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(FilterRulesSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Filter Rule list',
      tags: ['FilterRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', FilterRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/filter_rules/:index',
    describeRoute({
      description: "Returns one Filter Rule configuration by it's index in the specified Frontend.",
      operationId: 'getFilterRuleFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterRuleSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one Filter Rule',
      tags: ['FilterRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/filter_rules/:index',
    describeRoute({
      description: "Replaces a Filter Rule configuration by it's index in the specified Frontend.",
      operationId: 'replaceFilterRuleFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterRuleSchema) } },
          description: 'Filter Rule replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(FilterRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Filter Rule',
      tags: ['FilterRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', FilterRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/filter_rules/:index',
    describeRoute({
      description: 'Adds a new Filter Rule in the specified Frontend.',
      operationId: 'createFilterRuleFrontend',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(FilterRuleSchema) } },
          description: 'Filter Rule created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(FilterRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new Filter Rule',
      tags: ['FilterRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', FilterRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/filter_rules/:index',
    describeRoute({
      description: "Deletes a Filter Rule configuration by it's index from the specified Frontend.",
      operationId: 'deleteFilterRuleFrontend',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Filter Rule deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a Filter Rule',
      tags: ['FilterRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/filter_sequences',
    describeRoute({
      description: 'Returns all Filter Sequences that are configured in specified Frontend.',
      operationId: 'getAllFilterSequenceFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterSequencesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all Filter Sequences',
      tags: ['FilterSequence'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/filter_sequences',
    describeRoute({
      description: 'Replaces a whole list of Filter Sequences with the list given in parameter',
      operationId: 'replaceAllFilterSequenceFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterSequencesSchema) } },
          description: 'All Filter Sequence lines replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(FilterSequencesSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Filter Sequence list',
      tags: ['FilterSequence'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', FilterSequencesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/filter_sequences/:index',
    describeRoute({
      description:
        "Returns one Filter Sequence configuration by it's index in the specified Frontend.",
      operationId: 'getFilterSequenceFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterSequenceSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one Filter Sequence',
      tags: ['FilterSequence'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/filter_sequences/:index',
    describeRoute({
      description:
        "Replaces a Filter Sequence configuration by it's index in the specified Frontend.",
      operationId: 'replaceFilterSequenceFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterSequenceSchema) } },
          description: 'Filter Sequence replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(FilterSequenceSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Filter Sequence',
      tags: ['FilterSequence'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', FilterSequenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/filter_sequences/:index',
    describeRoute({
      description: 'Adds a new Filter Sequence in the specified Frontend.',
      operationId: 'createFilterSequenceFrontend',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(FilterSequenceSchema) } },
          description: 'Filter Sequence created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(FilterSequenceSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new Filter Sequence',
      tags: ['FilterSequence'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', FilterSequenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/filter_sequences/:index',
    describeRoute({
      description:
        "Deletes a Filter Sequence configuration by it's index from the specified Frontend.",
      operationId: 'deleteFilterSequenceFrontend',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Filter Sequence deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a Filter Sequence',
      tags: ['FilterSequence'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/filters',
    describeRoute({
      description: 'Returns all Filters that are configured in specified Frontend.',
      operationId: 'getAllFilterFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FiltersSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all Filters',
      tags: ['Filter'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/filters',
    describeRoute({
      description:
        'Replaces a whole list of Filters with the list given in parameter for the specified Frontend.',
      operationId: 'replaceAllFilterFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FiltersSchema) } },
          description: 'All Filters replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(FiltersSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Filter list',
      tags: ['Filter'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', FiltersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/filters/:index',
    describeRoute({
      description: 'Returns one Filter configuration by its index in the specified Frontend.',
      operationId: 'getFilterFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one Filter',
      tags: ['Filter'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/filters/:index',
    describeRoute({
      description: 'Replaces a Filter configuration by its index in the specified Frontend.',
      operationId: 'replaceFilterFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterSchema) } },
          description: 'Filter replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(FilterSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Filter',
      tags: ['Filter'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', FilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/filters/:index',
    describeRoute({
      description: 'Adds a new Filter of the specified type in the specified Frontend.',
      operationId: 'createFilterFrontend',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(FilterSchema) } },
          description: 'Filter created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(FilterSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new Filter',
      tags: ['Filter'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', FilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/filters/:index',
    describeRoute({
      description: 'Deletes a Filter configuration by its index from the specified Frontend.',
      operationId: 'deleteFilterFrontend',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Filter deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a Filter',
      tags: ['Filter'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/force_be_switches',
    describeRoute({
      description: 'Returns all force-be-switch rules configured on the specified frontend.',
      operationId: 'getAllForceBeSwitches',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ForceBeSwitchesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of force-be-switch rules',
      tags: ['ForceBeSwitch'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/force_be_switches',
    describeRoute({
      description: 'Adds a new force-be-switch rule on the specified frontend.',
      operationId: 'createForceBeSwitch',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ForceBeSwitchSchema) } },
          description: 'ForceBeSwitch created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(ForceBeSwitchSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new force-be-switch rule',
      tags: ['ForceBeSwitch'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', ForceBeSwitchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/force_be_switches/:index',
    describeRoute({
      description: 'Returns a single force-be-switch rule by its index on the specified frontend.',
      operationId: 'getForceBeSwitch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ForceBeSwitchSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one force-be-switch rule',
      tags: ['ForceBeSwitch'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/force_be_switches/:index',
    describeRoute({
      description: 'Replaces a force-be-switch rule by its index on the specified frontend.',
      operationId: 'replaceForceBeSwitch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ForceBeSwitchSchema) } },
          description: 'ForceBeSwitch replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(ForceBeSwitchSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a force-be-switch rule',
      tags: ['ForceBeSwitch'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', ForceBeSwitchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/force_be_switches/:index',
    describeRoute({
      description: 'Deletes a force-be-switch rule by its index on the specified frontend.',
      operationId: 'deleteForceBeSwitch',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'ForceBeSwitch deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a force-be-switch rule',
      tags: ['ForceBeSwitch'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/http_after_response_rules',
    describeRoute({
      description:
        'Returns all HTTP After Response Rules that are configured in specified Frontend.',
      operationId: 'getAllHTTPAfterResponseRuleFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpAfterResponseRulesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all HTTP After Response Rules',
      tags: ['HTTPAfterResponseRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/http_after_response_rules',
    describeRoute({
      description:
        'Replaces a whole list of HTTP After Response Rules with the list given in parameter for the specified Frontend.',
      operationId: 'replaceAllHTTPAfterResponseRuleFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpAfterResponseRulesSchema) } },
          description: 'All HTTP After Response Rules replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpAfterResponseRulesSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace an HTTP After Response Rule list',
      tags: ['HTTPAfterResponseRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpAfterResponseRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/http_after_response_rules/:index',
    describeRoute({
      description:
        'Returns one HTTP After Response Rule configuration by its index in the specified Frontend.',
      operationId: 'getHTTPAfterResponseRuleFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpAfterResponseRuleSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one HTTP After Response Rule',
      tags: ['HTTPAfterResponseRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/http_after_response_rules/:index',
    describeRoute({
      description:
        'Replaces a HTTP After Response Rule configuration by its index in the specified Frontend.',
      operationId: 'replaceHTTPAfterResponseRuleFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpAfterResponseRuleSchema) } },
          description: 'HTTP After Response Rule replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpAfterResponseRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a HTTP After Response Rule',
      tags: ['HTTPAfterResponseRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpAfterResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/http_after_response_rules/:index',
    describeRoute({
      description:
        'Adds a new HTTP After Response Rule of the specified type in the specified Frontend.',
      operationId: 'createHTTPAfterResponseRuleFrontend',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(HttpAfterResponseRuleSchema) } },
          description: 'HTTP After Response Rule created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpAfterResponseRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new HTTP After Response Rule',
      tags: ['HTTPAfterResponseRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpAfterResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/http_after_response_rules/:index',
    describeRoute({
      description:
        'Deletes a HTTP After Response Rule configuration by its index from the specified Frontend.',
      operationId: 'deleteHTTPAfterResponseRuleFrontend',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'HTTP After Response Rule deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a HTTP After Response Rule',
      tags: ['HTTPAfterResponseRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/http_error_rules',
    describeRoute({
      description: 'Returns all HTTP Error Rules that are configured in specified Frontend.',
      operationId: 'getAllHTTPErrorRuleFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpErrorRulesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all HTTP Error Rules',
      tags: ['HTTPErrorRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/http_error_rules',
    describeRoute({
      description:
        'Replaces a whole list of HTTP Error Rules with the list given in parameter for the specified Frontend.',
      operationId: 'replaceAllHTTPErrorRuleFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpErrorRulesSchema) } },
          description: 'All HTTP Error Rules replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpErrorRulesSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace an HTTP Error Rule list',
      tags: ['HTTPErrorRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpErrorRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/http_error_rules/:index',
    describeRoute({
      description:
        'Returns one HTTP Error Rule configuration by its index in the specified Frontend.',
      operationId: 'getHTTPErrorRuleFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpErrorRuleSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one HTTP Error Rule',
      tags: ['HTTPErrorRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/http_error_rules/:index',
    describeRoute({
      description:
        'Replaces a HTTP Error Rule configuration by its index in the specified Frontend.',
      operationId: 'replaceHTTPErrorRuleFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpErrorRuleSchema) } },
          description: 'HTTP Error Rule replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpErrorRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a HTTP Error Rule',
      tags: ['HTTPErrorRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpErrorRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/http_error_rules/:index',
    describeRoute({
      description: 'Adds a new HTTP Error Rule of the specified type in the specified Frontend.',
      operationId: 'createHTTPErrorRuleFrontend',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(HttpErrorRuleSchema) } },
          description: 'HTTP Error Rule created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpErrorRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new HTTP Error Rule',
      tags: ['HTTPErrorRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpErrorRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/http_error_rules/:index',
    describeRoute({
      description:
        'Deletes a HTTP Error Rule configuration by its index from the specified Frontend.',
      operationId: 'deleteHTTPErrorRuleFrontend',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'HTTP Error Rule deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a HTTP Error Rule',
      tags: ['HTTPErrorRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/http_request_rules',
    describeRoute({
      description: 'Returns all HTTP Request Rules that are configured in specified Frontend.',
      operationId: 'getAllHTTPRequestRuleFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpRequestRulesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all HTTP Request Rules',
      tags: ['HTTPRequestRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/http_request_rules',
    describeRoute({
      description:
        'Replaces a whole list of HTTP Request Rules with the list given in parameter for the specified Frontend.',
      operationId: 'replaceAllHTTPRequestRuleFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpRequestRulesSchema) } },
          description: 'All HTTP Request Rules replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpRequestRulesSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace an HTTP Request Rule list',
      tags: ['HTTPRequestRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpRequestRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/http_request_rules/:index',
    describeRoute({
      description:
        'Returns one HTTP Request Rule configuration by its index in the specified Frontend.',
      operationId: 'getHTTPRequestRuleFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpRequestRuleSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one HTTP Request Rule',
      tags: ['HTTPRequestRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/http_request_rules/:index',
    describeRoute({
      description:
        'Replaces a HTTP Request Rule configuration by its index in the specified Frontend.',
      operationId: 'replaceHTTPRequestRuleFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpRequestRuleSchema) } },
          description: 'HTTP Request Rule replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpRequestRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a HTTP Request Rule',
      tags: ['HTTPRequestRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpRequestRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/http_request_rules/:index',
    describeRoute({
      description: 'Adds a new HTTP Request Rule of the specified type in the specified Frontend.',
      operationId: 'createHTTPRequestRuleFrontend',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(HttpRequestRuleSchema) } },
          description: 'HTTP Request Rule created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpRequestRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new HTTP Request Rule',
      tags: ['HTTPRequestRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpRequestRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/http_request_rules/:index',
    describeRoute({
      description:
        'Deletes a HTTP Request Rule configuration by its index from the specified Frontend.',
      operationId: 'deleteHTTPRequestRuleFrontend',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'HTTP Request Rule deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a HTTP Request Rule',
      tags: ['HTTPRequestRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/http_response_rules',
    describeRoute({
      description: 'Returns all HTTP Response Rules that are configured in specified Frontend.',
      operationId: 'getAllHTTPResponseRuleFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpResponseRulesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all HTTP Response Rules',
      tags: ['HTTPResponseRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/http_response_rules',
    describeRoute({
      description:
        'Replaces a whole list of HTTP Response Rules with the list given in parameter for the specified Frontend.',
      operationId: 'replaceAllHTTPResponseRuleFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpResponseRulesSchema) } },
          description: 'All HTTP Response Rules replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpResponseRulesSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace an HTTP Response Rule list',
      tags: ['HTTPResponseRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpResponseRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/http_response_rules/:index',
    describeRoute({
      description:
        'Returns one HTTP Response Rule configuration by its index in the specified Frontend.',
      operationId: 'getHTTPResponseRuleFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpResponseRuleSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one HTTP Response Rule',
      tags: ['HTTPResponseRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/http_response_rules/:index',
    describeRoute({
      description:
        'Replaces a HTTP Response Rule configuration by its index in the specified Frontend.',
      operationId: 'replaceHTTPResponseRuleFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpResponseRuleSchema) } },
          description: 'HTTP Response Rule replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpResponseRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a HTTP Response Rule',
      tags: ['HTTPResponseRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/http_response_rules/:index',
    describeRoute({
      description: 'Adds a new HTTP Response Rule of the specified type in the specified Frontend.',
      operationId: 'createHTTPResponseRuleFrontend',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(HttpResponseRuleSchema) } },
          description: 'HTTP Response Rule created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpResponseRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new HTTP Response Rule',
      tags: ['HTTPResponseRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/http_response_rules/:index',
    describeRoute({
      description:
        'Deletes a HTTP Response Rule configuration by its index from the specified Frontend.',
      operationId: 'deleteHTTPResponseRuleFrontend',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'HTTP Response Rule deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a HTTP Response Rule',
      tags: ['HTTPResponseRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/log_targets',
    describeRoute({
      description: 'Returns all Log Targets that are configured in specified Frontend.',
      operationId: 'getAllLogTargetFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LogTargetsSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all Log Targets',
      tags: ['LogTarget'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/log_targets',
    describeRoute({
      description:
        'Replaces a whole list of Log Targets with the list given in parameter for the specified Frontend.',
      operationId: 'replaceAllLogTargetFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LogTargetsSchema) } },
          description: 'All Log Targets replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(LogTargetsSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Log Target list',
      tags: ['LogTarget'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', LogTargetsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/log_targets/:index',
    describeRoute({
      description: 'Returns one Log Target configuration by its index in the specified Frontend.',
      operationId: 'getLogTargetFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LogTargetSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one Log Target',
      tags: ['LogTarget'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/log_targets/:index',
    describeRoute({
      description: 'Replaces a Log Target configuration by its index in the specified Frontend.',
      operationId: 'replaceLogTargetFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LogTargetSchema) } },
          description: 'Log Target replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(LogTargetSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Log Target',
      tags: ['LogTarget'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/log_targets/:index',
    describeRoute({
      description: 'Adds a new Log Target of the specified type in the specified Frontend.',
      operationId: 'createLogTargetFrontend',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LogTargetSchema) } },
          description: 'Log Target created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(LogTargetSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new Log Target',
      tags: ['LogTarget'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/log_targets/:index',
    describeRoute({
      description: 'Deletes a Log Target configuration by its index from the specified Frontend.',
      operationId: 'deleteLogTargetFrontend',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Log Target deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a Log Target',
      tags: ['LogTarget'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/quic_initial_rules',
    describeRoute({
      description: 'Returns all QUIC Initial Rules that are configured in specified Frontend.',
      operationId: 'getAllQUICInitialRuleFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(QuicInitialRulesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all QUIC Initial Rules',
      tags: ['QUICInitialRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/quic_initial_rules',
    describeRoute({
      description:
        'Replaces a whole list of QUIC Initial Rules with the list given in parameter for the specified Frontend.',
      operationId: 'replaceAllQUICInitialRuleFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(QuicInitialRulesSchema) } },
          description: 'All QUIC Initial Rules replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(QuicInitialRulesSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a QUIC Initial Rule list',
      tags: ['QUICInitialRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', QuicInitialRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/quic_initial_rules/:index',
    describeRoute({
      description:
        'Returns one QUIC Initial Rule configuration by its index in the specified Frontend.',
      operationId: 'getQUICInitialRuleFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(QuicInitialRuleSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one QUIC Initial Rule',
      tags: ['QUICInitialRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/quic_initial_rules/:index',
    describeRoute({
      description:
        'Replaces a QUIC Initial Rule configuration by its index in the specified Frontend.',
      operationId: 'replaceQUICInitialRuleFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(QuicInitialRuleSchema) } },
          description: 'QUIC Initial Rule replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(QuicInitialRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a QUIC Initial Rule',
      tags: ['QUICInitialRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', QuicInitialRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/quic_initial_rules/:index',
    describeRoute({
      description: 'Adds a new QUIC Initial Rule of the specified type in the specified Frontend.',
      operationId: 'createQUICInitialRuleFrontend',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(QuicInitialRuleSchema) } },
          description: 'QUIC Initial Rule created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(QuicInitialRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new QUIC Initial Rule',
      tags: ['QUICInitialRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', QuicInitialRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/quic_initial_rules/:index',
    describeRoute({
      description:
        'Deletes a QUIC Initial Rule configuration by its index from the specified Frontend.',
      operationId: 'deleteQUICInitialRuleFrontend',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'QUIC Initial Rule deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a QUIC Initial Rule',
      tags: ['QUICInitialRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/ssl_front_uses',
    describeRoute({
      description: 'Returns all SSL Front Uses that are configured in specified Frontend.',
      operationId: 'getAllSSLFrontUses',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SslFrontUsesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all SSL Front Uses',
      tags: ['SSLFrontUse'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/ssl_front_uses',
    describeRoute({
      description: 'Adds a new SSL Front Use in the specified Frontend.',
      operationId: 'createSSLFrontUse',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SslFrontUseSchema) } },
          description: 'SSL Front Use created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(SslFrontUseSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new SSL Front Use',
      tags: ['SSLFrontUse'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', SslFrontUseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/ssl_front_uses/:index',
    describeRoute({
      description:
        'Returns one SSL Front Use configuration by its index in the specified Frontend.',
      operationId: 'getSSLFrontUse',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SslFrontUseSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one SSL Front Use',
      tags: ['SSLFrontUse'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/ssl_front_uses/:index',
    describeRoute({
      description: 'Replaces a SSL Front Use configuration by its index in the specified Frontend.',
      operationId: 'replaceSSLFrontUse',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SslFrontUseSchema) } },
          description: 'SSL Front Use replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(SslFrontUseSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a SSL Front Use',
      tags: ['SSLFrontUse'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', SslFrontUseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/ssl_front_uses/:index',
    describeRoute({
      description:
        'Deletes a SSL Front Use configuration by its index from the specified Frontend.',
      operationId: 'deleteSSLFrontUse',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'SSL Front Use deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a SSL Front Use',
      tags: ['SSLFrontUse'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/tcp_request_rules',
    describeRoute({
      description: 'Returns all TCP Request Rules that are configured in specified Frontend.',
      operationId: 'getAllTCPRequestRuleFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TcpRequestRulesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all TCP Request Rules',
      tags: ['TCPRequestRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/tcp_request_rules',
    describeRoute({
      description:
        'Replaces a whole list of TCP Request Rules with the list given in parameter for the specified Frontend.',
      operationId: 'replaceAllTCPRequestRuleFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TcpRequestRulesSchema) } },
          description: 'All TCP Request Rules replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(TcpRequestRulesSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a TCP Request Rule list',
      tags: ['TCPRequestRule'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', TcpRequestRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/tcp_request_rules/:index',
    describeRoute({
      description:
        'Returns one TCP Request Rule configuration by its index in the specified Frontend.',
      operationId: 'getTCPRequestRuleFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TcpRequestRuleSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one TCP Request Rule',
      tags: ['TCPRequestRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/tcp_request_rules/:index',
    describeRoute({
      description:
        'Replaces a TCP Request Rule configuration by its index in the specified Frontend.',
      operationId: 'replaceTCPRequestRuleFrontend',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TcpRequestRuleSchema) } },
          description: 'TCP Request Rule replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(TcpRequestRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a TCP Request Rule',
      tags: ['TCPRequestRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', TcpRequestRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/tcp_request_rules/:index',
    describeRoute({
      description: 'Adds a new TCP Request Rule of the specified type in the specified Frontend.',
      operationId: 'createTCPRequestRuleFrontend',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(TcpRequestRuleSchema) } },
          description: 'TCP Request Rule created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(TcpRequestRuleSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new TCP Request Rule',
      tags: ['TCPRequestRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', TcpRequestRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/tcp_request_rules/:index',
    describeRoute({
      description:
        'Deletes a TCP Request Rule configuration by its index from the specified Frontend.',
      operationId: 'deleteTCPRequestRuleFrontend',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'TCP Request Rule deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a TCP Request Rule',
      tags: ['TCPRequestRule'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/global',
    describeRoute({
      description: 'Returns global part of configuration.',
      operationId: 'getGlobal',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GlobalSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return a global part of configuration',
      tags: ['Global'],
    }),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/global',
    describeRoute({
      description: 'Replace global part of config.',
      operationId: 'replaceGlobal',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GlobalSchema) } },
          description: 'Global replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(GlobalSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace global',
      tags: ['Global'],
    }),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    ),
    validator('json', GlobalSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/global/log_targets',
    describeRoute({
      description: 'Returns all Log Targets that are configured in the global section.',
      operationId: 'getAllLogTargetGlobal',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LogTargetsSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all global Log Targets',
      tags: ['LogTarget'],
    }),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/global/log_targets',
    describeRoute({
      description: 'Replaces a whole list of global Log Targets with the list given in parameter.',
      operationId: 'replaceAllLogTargetGlobal',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LogTargetsSchema) } },
          description: 'All global Log Targets replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(LogTargetsSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a global Log Target list',
      tags: ['LogTarget'],
    }),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', LogTargetsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/global/log_targets/:index',
    describeRoute({
      description: 'Returns one global Log Target configuration by its index.',
      operationId: 'getLogTargetGlobal',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LogTargetSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one global Log Target',
      tags: ['LogTarget'],
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/global/log_targets/:index',
    describeRoute({
      description: 'Replaces a global Log Target configuration by its index.',
      operationId: 'replaceLogTargetGlobal',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LogTargetSchema) } },
          description: 'Global Log Target replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(LogTargetSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a global Log Target',
      tags: ['LogTarget'],
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/global/log_targets/:index',
    describeRoute({
      description: 'Adds a new global Log Target.',
      operationId: 'createLogTargetGlobal',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LogTargetSchema) } },
          description: 'Global Log Target created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(LogTargetSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new global Log Target',
      tags: ['LogTarget'],
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/global/log_targets/:index',
    describeRoute({
      description: 'Deletes a global Log Target configuration by its index.',
      operationId: 'deleteLogTargetGlobal',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Global Log Target deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a global Log Target',
      tags: ['LogTarget'],
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/groups',
    describeRoute({
      description: 'Returns an array of all groups belonging to the specified userlist.',
      operationId: 'getGroups',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupsSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of groups',
      tags: ['Group'],
    }),
    validator('query', v.object({ userlist: v.string(), transaction_id: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/groups',
    describeRoute({
      description: 'Adds a new group to the specified userlist.',
      operationId: 'createGroup',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(GroupSchema) } },
          description: 'Group created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(GroupSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a group',
      tags: ['Group'],
    }),
    validator(
      'query',
      v.object({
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
    ),
    validator('json', GroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/groups/:name',
    describeRoute({
      description: 'Returns one group from the specified userlist by name.',
      operationId: 'getGroup',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return a group',
      tags: ['Group'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator('query', v.object({ userlist: v.string(), transaction_id: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/groups/:name',
    describeRoute({
      description: 'Replaces a group in the specified userlist by name.',
      operationId: 'replaceGroup',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupSchema) } },
          description: 'Group replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(GroupSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a group',
      tags: ['Group'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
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
    ),
    validator('json', GroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/groups/:name',
    describeRoute({
      description: 'Deletes a group from the specified userlist by name.',
      operationId: 'deleteGroup',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Group deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a group',
      tags: ['Group'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/healthchecks',
    describeRoute({
      description: 'Returns an array of all configured health checks.',
      operationId: 'getHealthChecks',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HealthChecksSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of health checks',
      tags: ['HealthCheck'],
    }),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/healthchecks',
    describeRoute({
      description: 'Adds a new health check to the configuration file.',
      operationId: 'createHealthCheck',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(HealthCheckSchema) } },
          description: 'Health check created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HealthCheckSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a health check',
      tags: ['HealthCheck'],
    }),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    ),
    validator('json', HealthCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/healthchecks/:name',
    describeRoute({
      description: 'Returns one health check configuration by its name.',
      operationId: 'getHealthCheck',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HealthCheckSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return a health check',
      tags: ['HealthCheck'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/healthchecks/:name',
    describeRoute({
      description: 'Replaces a health check configuration by its name.',
      operationId: 'replaceHealthCheck',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HealthCheckSchema) } },
          description: 'Health check replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HealthCheckSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a health check',
      tags: ['HealthCheck'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    ),
    validator('json', HealthCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/healthchecks/:name',
    describeRoute({
      description: 'Deletes a health check from the configuration by its name.',
      operationId: 'deleteHealthCheck',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Health check deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a health check',
      tags: ['HealthCheck'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/healthchecks/:parent_name/http_checks',
    describeRoute({
      description: 'Returns all HTTP Checks that are configured in specified Healthcheck.',
      operationId: 'getAllHTTPCheckHealthcheck',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpChecksSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all HTTP Checks',
      tags: ['HTTPCheck'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/healthchecks/:parent_name/http_checks',
    describeRoute({
      description:
        'Replaces a whole list of HTTP Checks with the list given in parameter for the specified Healthcheck.',
      operationId: 'replaceAllHTTPCheckHealthcheck',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpChecksSchema) } },
          description: 'All HTTP Checks replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpChecksSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace an HTTP Check list',
      tags: ['HTTPCheck'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpChecksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/healthchecks/:parent_name/http_checks/:index',
    describeRoute({
      description:
        'Returns one HTTP Check configuration by its index in the specified Healthcheck.',
      operationId: 'getHTTPCheckHealthcheck',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpCheckSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one HTTP Check',
      tags: ['HTTPCheck'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/healthchecks/:parent_name/http_checks/:index',
    describeRoute({
      description: 'Replaces a HTTP Check configuration by its index in the specified Healthcheck.',
      operationId: 'replaceHTTPCheckHealthcheck',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpCheckSchema) } },
          description: 'HTTP Check replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpCheckSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a HTTP Check',
      tags: ['HTTPCheck'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/healthchecks/:parent_name/http_checks/:index',
    describeRoute({
      description: 'Adds a new HTTP Check of the specified type in the specified Healthcheck.',
      operationId: 'createHTTPCheckHealthcheck',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(HttpCheckSchema) } },
          description: 'HTTP Check created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpCheckSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new HTTP Check',
      tags: ['HTTPCheck'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/healthchecks/:parent_name/http_checks/:index',
    describeRoute({
      description:
        'Deletes a HTTP Check configuration by its index from the specified Healthcheck.',
      operationId: 'deleteHTTPCheckHealthcheck',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'HTTP Check deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a HTTP Check',
      tags: ['HTTPCheck'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/healthchecks/:parent_name/tcp_checks',
    describeRoute({
      description: 'Returns all TCP Checks that are configured in specified Healthcheck.',
      operationId: 'getAllTCPCheckHealthcheck',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TcpChecksSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all TCP Checks',
      tags: ['TCPCheck'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/healthchecks/:parent_name/tcp_checks',
    describeRoute({
      description:
        'Replaces a whole list of TCP Checks with the list given in parameter for the specified Healthcheck.',
      operationId: 'replaceAllTCPCheckHealthcheck',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TcpChecksSchema) } },
          description: 'All TCP Checks replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(TcpChecksSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a TCP Check list',
      tags: ['TCPCheck'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', TcpChecksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/healthchecks/:parent_name/tcp_checks/:index',
    describeRoute({
      description: 'Returns one TCP Check configuration by its index in the specified Healthcheck.',
      operationId: 'getTCPCheckHealthcheck',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TcpCheckSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one TCP Check',
      tags: ['TCPCheck'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/healthchecks/:parent_name/tcp_checks/:index',
    describeRoute({
      description: 'Replaces a TCP Check configuration by its index in the specified Healthcheck.',
      operationId: 'replaceTCPCheckHealthcheck',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TcpCheckSchema) } },
          description: 'TCP Check replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(TcpCheckSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a TCP Check',
      tags: ['TCPCheck'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', TcpCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/healthchecks/:parent_name/tcp_checks/:index',
    describeRoute({
      description: 'Adds a new TCP Check of the specified type in the specified Healthcheck.',
      operationId: 'createTCPCheckHealthcheck',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(TcpCheckSchema) } },
          description: 'TCP Check created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(TcpCheckSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new TCP Check',
      tags: ['TCPCheck'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', TcpCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/healthchecks/:parent_name/tcp_checks/:index',
    describeRoute({
      description: 'Deletes a TCP Check configuration by its index from the specified Healthcheck.',
      operationId: 'deleteTCPCheckHealthcheck',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'TCP Check deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a TCP Check',
      tags: ['TCPCheck'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/http_errors_sections',
    describeRoute({
      description: 'Returns an array of all configured HTTP errors sections.',
      operationId: 'getHTTPErrorsSections',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpErrorsSectionsSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of HTTP errors sections',
      tags: ['HTTPErrors'],
    }),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/http_errors_sections',
    describeRoute({
      description: 'Adds a new HTTP errors section to the configuration file.',
      operationId: 'createHTTPErrorsSection',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(HttpErrorsSectionSchema) } },
          description: 'HTTP errors section created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpErrorsSectionSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a HTTP errors section',
      tags: ['HTTPErrors'],
    }),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpErrorsSectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/http_errors_sections/:name',
    describeRoute({
      description: 'Returns one HTTP errors section configuration by its name.',
      operationId: 'getHTTPErrorsSection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpErrorsSectionSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return a HTTP errors section',
      tags: ['HTTPErrors'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/http_errors_sections/:name',
    describeRoute({
      description: 'Replaces a HTTP errors section configuration by its name.',
      operationId: 'replaceHTTPErrorsSection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpErrorsSectionSchema) } },
          description: 'HTTP errors section replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpErrorsSectionSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a HTTP errors section',
      tags: ['HTTPErrors'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpErrorsSectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/http_errors_sections/:name',
    describeRoute({
      description: 'Deletes a HTTP errors section from the configuration by its name.',
      operationId: 'deleteHTTPErrorsSection',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'HTTP errors section deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a HTTP errors section',
      tags: ['HTTPErrors'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/http_hardenings',
    describeRoute({
      description: 'Returns an array of all the configured http_hardening sections in HAProxy',
      operationId: 'getHTTPHardenings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpHardeningsSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return all the HTTP Hardening profiles',
      tags: ['HTTPHardening'],
    }),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/http_hardenings',
    describeRoute({
      description: 'Creates a new http_hardening section',
      operationId: 'createHTTPHardening',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(HttpHardeningSchema) } },
          description: 'HTTP Hardening profile created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpHardeningSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new HTTP Hardening profile',
      tags: ['HTTPHardening'],
    }),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpHardeningSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/http_hardenings/:name',
    describeRoute({
      description: 'Find an http_hardening section by its name',
      operationId: 'getHTTPHardening',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpHardeningSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return an HTTP Hardening profile',
      tags: ['HTTPHardening'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/http_hardenings/:name',
    describeRoute({
      description: "Modifies an http_hardening's configuration by its name",
      operationId: 'editHTTPHardening',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HttpHardeningSchema) } },
          description: 'http_hardening configuration updated',
        },
        '202': {
          content: { 'application/json': { schema: resolver(HttpHardeningSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Modify an HTTP Hardening profile',
      tags: ['HTTPHardening'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', HttpHardeningSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/http_hardenings/:name',
    describeRoute({
      description: 'Deletes an http_hardening section from the configuration',
      operationId: 'deleteHTTPHardening',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'http_hardening deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete an HTTP Hardening profile',
      tags: ['HTTPHardening'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/log_forwards',
    describeRoute({
      description: 'Returns an array of all configured log forwards.',
      operationId: 'getLogForwards',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LogForwardsSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of log forwards',
      tags: ['LogForward'],
    }),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/log_forwards',
    describeRoute({
      description: 'Adds a new log forward to the configuration file.',
      operationId: 'createLogForward',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LogForwardSchema) } },
          description: 'Log forward created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(LogForwardSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a log forward',
      tags: ['LogForward'],
    }),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    ),
    validator('json', LogForwardSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/log_forwards/:name',
    describeRoute({
      description: 'Returns one log forward configuration by its name.',
      operationId: 'getLogForward',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LogForwardSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return a log forward',
      tags: ['LogForward'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/log_forwards/:name',
    describeRoute({
      description: 'Replaces a log forward configuration by its name.',
      operationId: 'replaceLogForward',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LogForwardSchema) } },
          description: 'Log forward replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(LogForwardSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a log forward',
      tags: ['LogForward'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    ),
    validator('json', LogForwardSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/log_forwards/:name',
    describeRoute({
      description: 'Deletes a log forward from the configuration by its name.',
      operationId: 'deleteLogForward',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Log forward deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a log forward',
      tags: ['LogForward'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/log_forwards/:parent_name/binds',
    describeRoute({
      description: 'Returns all binds that are configured in specified LogForward.',
      operationId: 'getAllBindLogForward',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BindsSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of binds',
      tags: ['Bind'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/log_forwards/:parent_name/binds',
    describeRoute({
      description: 'Adds a new bind in the specified LogForward.',
      operationId: 'createBindLogForward',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(BindSchema) } },
          description: 'Bind created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(BindSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new bind',
      tags: ['Bind'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', BindSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/log_forwards/:parent_name/binds/:name',
    describeRoute({
      description: 'Returns one bind configuration by its name in the specified LogForward.',
      operationId: 'getBindLogForward',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BindSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one bind',
      tags: ['Bind'],
    }),
    validator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/log_forwards/:parent_name/binds/:name',
    describeRoute({
      description: 'Replaces a bind configuration by its name in the specified LogForward.',
      operationId: 'replaceBindLogForward',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BindSchema) } },
          description: 'Bind replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(BindSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a bind',
      tags: ['Bind'],
    }),
    validator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', BindSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/log_forwards/:parent_name/binds/:name',
    describeRoute({
      description: 'Deletes a bind configuration by its name from the specified LogForward.',
      operationId: 'deleteBindLogForward',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Bind deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a bind',
      tags: ['Bind'],
    }),
    validator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/log_forwards/:parent_name/dgram_binds',
    describeRoute({
      description: 'Returns all dgram binds that are configured in specified log forward.',
      operationId: 'getDgramBinds',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DgramBindsSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of dgram binds',
      tags: ['DgramBind'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/log_forwards/:parent_name/dgram_binds',
    describeRoute({
      description: 'Adds a new dgram bind in the specified log forward.',
      operationId: 'createDgramBind',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(DgramBindSchema) } },
          description: 'Dgram Bind created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(DgramBindSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new dgram bind',
      tags: ['DgramBind'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', DgramBindSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/log_forwards/:parent_name/dgram_binds/:name',
    describeRoute({
      description: 'Returns one dgram bind configuration by its name in the specified log forward.',
      operationId: 'getDgramBind',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DgramBindSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one dgram bind',
      tags: ['DgramBind'],
    }),
    validator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/log_forwards/:parent_name/dgram_binds/:name',
    describeRoute({
      description: 'Replaces a dgram bind configuration by its name in the specified log forward.',
      operationId: 'replaceDgramBind',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DgramBindSchema) } },
          description: 'Dgram Bind replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(DgramBindSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a dgram bind',
      tags: ['DgramBind'],
    }),
    validator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', DgramBindSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/log_forwards/:parent_name/dgram_binds/:name',
    describeRoute({
      description: 'Deletes a dgram bind configuration by its name from the specified log forward.',
      operationId: 'deleteDgramBind',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Dgram Bind deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a dgram bind',
      tags: ['DgramBind'],
    }),
    validator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/log_forwards/:parent_name/log_targets',
    describeRoute({
      description: 'Returns all Log Targets that are configured in specified LogForward.',
      operationId: 'getAllLogTargetLogForward',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LogTargetsSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all Log Targets',
      tags: ['LogTarget'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/log_forwards/:parent_name/log_targets',
    describeRoute({
      description:
        'Replaces a whole list of Log Targets with the list given in parameter for the specified LogForward.',
      operationId: 'replaceAllLogTargetLogForward',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LogTargetsSchema) } },
          description: 'All Log Targets replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(LogTargetsSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Log Target list',
      tags: ['LogTarget'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', LogTargetsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/log_forwards/:parent_name/log_targets/:index',
    describeRoute({
      description: 'Returns one Log Target configuration by its index in the specified LogForward.',
      operationId: 'getLogTargetLogForward',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LogTargetSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one Log Target',
      tags: ['LogTarget'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/log_forwards/:parent_name/log_targets/:index',
    describeRoute({
      description: 'Replaces a Log Target configuration by its index in the specified LogForward.',
      operationId: 'replaceLogTargetLogForward',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LogTargetSchema) } },
          description: 'Log Target replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(LogTargetSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Log Target',
      tags: ['LogTarget'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/log_forwards/:parent_name/log_targets/:index',
    describeRoute({
      description: 'Adds a new Log Target of the specified type in the specified LogForward.',
      operationId: 'createLogTargetLogForward',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LogTargetSchema) } },
          description: 'Log Target created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(LogTargetSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new Log Target',
      tags: ['LogTarget'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/log_forwards/:parent_name/log_targets/:index',
    describeRoute({
      description: 'Deletes a Log Target configuration by its index from the specified LogForward.',
      operationId: 'deleteLogTargetLogForward',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Log Target deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a Log Target',
      tags: ['LogTarget'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/log_profiles',
    describeRoute({
      description: 'Returns an array of all configured log profiles.',
      operationId: 'getLogProfiles',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LogProfilesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of log profiles',
      tags: ['LogProfile'],
    }),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/log_profiles',
    describeRoute({
      description: 'Adds a new log profile to the configuration file.',
      operationId: 'createLogProfile',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LogProfileSchema) } },
          description: 'Log profile created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(LogProfileSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a log profile',
      tags: ['LogProfile'],
    }),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', LogProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/log_profiles/:name',
    describeRoute({
      description: 'Returns one log profile configuration by its name.',
      operationId: 'getLogProfile',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LogProfileSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return a log profile',
      tags: ['LogProfile'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/log_profiles/:name',
    describeRoute({
      description: 'Replaces a log profile configuration by its name.',
      operationId: 'editLogProfile',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LogProfileSchema) } },
          description: 'Log profile replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(LogProfileSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a log profile',
      tags: ['LogProfile'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', LogProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/log_profiles/:name',
    describeRoute({
      description: 'Deletes a log profile from the configuration by its name.',
      operationId: 'deleteLogProfile',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Log profile deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a log profile',
      tags: ['LogProfile'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/loggers_sections',
    describeRoute({
      description: 'Returns an array of all configured loggers sections.',
      operationId: 'getLoggersSections',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LoggersSectionsSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of loggers sections',
      tags: ['LoggersSection'],
    }),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/loggers_sections',
    describeRoute({
      description: 'Adds a new loggers section to the configuration file.',
      operationId: 'createLoggersSection',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LoggersSectionSchema) } },
          description: 'Loggers section created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(LoggersSectionSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a loggers section',
      tags: ['LoggersSection'],
    }),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    ),
    validator('json', LoggersSectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/loggers_sections/:name',
    describeRoute({
      description: 'Returns one loggers section configuration by its name.',
      operationId: 'getLoggersSection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LoggersSectionSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return a loggers section',
      tags: ['LoggersSection'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/loggers_sections/:name',
    describeRoute({
      description: 'Replaces a loggers section configuration by its name.',
      operationId: 'replaceLoggersSection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LoggersSectionSchema) } },
          description: 'Loggers section replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(LoggersSectionSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a loggers section',
      tags: ['LoggersSection'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    ),
    validator('json', LoggersSectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/loggers_sections/:name',
    describeRoute({
      description: 'Deletes a loggers section from the configuration by its name.',
      operationId: 'deleteLoggersSection',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Loggers section deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a loggers section',
      tags: ['LoggersSection'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/loggers_sections/:parent_name/log_targets',
    describeRoute({
      description: 'Returns all Log Targets that are configured in specified LoggersSection.',
      operationId: 'getAllLogTargetLoggersSection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LogTargetsSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all Log Targets',
      tags: ['LogTarget'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/loggers_sections/:parent_name/log_targets',
    describeRoute({
      description:
        'Replaces a whole list of Log Targets with the list given in parameter for the specified LoggersSection.',
      operationId: 'replaceAllLogTargetLoggersSection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LogTargetsSchema) } },
          description: 'All Log Targets replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(LogTargetsSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Log Target list',
      tags: ['LogTarget'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', LogTargetsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/loggers_sections/:parent_name/log_targets/:index',
    describeRoute({
      description:
        'Returns one Log Target configuration by its index in the specified LoggersSection.',
      operationId: 'getLogTargetLoggersSection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LogTargetSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one Log Target',
      tags: ['LogTarget'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/loggers_sections/:parent_name/log_targets/:index',
    describeRoute({
      description:
        'Replaces a Log Target configuration by its index in the specified LoggersSection.',
      operationId: 'replaceLogTargetLoggersSection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LogTargetSchema) } },
          description: 'Log Target replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(LogTargetSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Log Target',
      tags: ['LogTarget'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/loggers_sections/:parent_name/log_targets/:index',
    describeRoute({
      description: 'Adds a new Log Target of the specified type in the specified LoggersSection.',
      operationId: 'createLogTargetLoggersSection',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LogTargetSchema) } },
          description: 'Log Target created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(LogTargetSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new Log Target',
      tags: ['LogTarget'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/loggers_sections/:parent_name/log_targets/:index',
    describeRoute({
      description:
        'Deletes a Log Target configuration by its index from the specified LoggersSection.',
      operationId: 'deleteLogTargetLoggersSection',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Log Target deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a Log Target',
      tags: ['LogTarget'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/mailer_entries',
    describeRoute({
      deprecated: true,
      description:
        'Returns an array of all mailer entries belonging to the specified mailers section.',
      operationId: 'getMailerEntries',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MailerEntriesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of mailer entries',
      tags: ['MailerEntry'],
    }),
    validator(
      'query',
      v.object({ mailers_section: v.string(), transaction_id: v.optional(v.string()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/mailer_entries',
    describeRoute({
      deprecated: true,
      description: 'Adds a new mailer entry to the specified mailers section.',
      operationId: 'createMailerEntry',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(MailerEntrySchema) } },
          description: 'Mailer entry created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(MailerEntrySchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a mailer entry',
      tags: ['MailerEntry'],
    }),
    validator(
      'query',
      v.object({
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
    ),
    validator('json', MailerEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/mailer_entries/:name',
    describeRoute({
      deprecated: true,
      description: 'Returns one mailer entry from the specified mailers section by name.',
      operationId: 'getMailerEntry',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MailerEntrySchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return a mailer entry',
      tags: ['MailerEntry'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({ mailers_section: v.string(), transaction_id: v.optional(v.string()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/mailer_entries/:name',
    describeRoute({
      deprecated: true,
      description: 'Replaces a mailer entry in the specified mailers section by name.',
      operationId: 'replaceMailerEntry',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MailerEntrySchema) } },
          description: 'Mailer entry replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(MailerEntrySchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a mailer entry',
      tags: ['MailerEntry'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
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
    ),
    validator('json', MailerEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/mailer_entries/:name',
    describeRoute({
      deprecated: true,
      description: 'Deletes a mailer entry from the specified mailers section by name.',
      operationId: 'deleteMailerEntry',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Mailer entry deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a mailer entry',
      tags: ['MailerEntry'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/mailers_section',
    describeRoute({
      deprecated: true,
      description: 'Returns an array of all configured mailers sections.',
      operationId: 'getMailersSections',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MailersSectionsSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of mailers sections',
      tags: ['Mailers'],
    }),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/mailers_section',
    describeRoute({
      deprecated: true,
      description: 'Adds a new mailers section to the configuration file.',
      operationId: 'createMailersSection',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(MailersSectionSchema) } },
          description: 'Mailers section created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(MailersSectionSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a mailers section',
      tags: ['Mailers'],
    }),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    ),
    validator('json', MailersSectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/mailers_section/:name',
    describeRoute({
      deprecated: true,
      description: 'Returns one mailers section configuration by its name.',
      operationId: 'getMailersSection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MailersSectionSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return a mailers section',
      tags: ['Mailers'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/mailers_section/:name',
    describeRoute({
      deprecated: true,
      description: 'Replaces a mailers section configuration by its name.',
      operationId: 'editMailersSection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MailersSectionSchema) } },
          description: 'Mailers section replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(MailersSectionSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a mailers section',
      tags: ['Mailers'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    ),
    validator('json', MailersSectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/mailers_section/:name',
    describeRoute({
      deprecated: true,
      description: 'Deletes a mailers section from the configuration by its name.',
      operationId: 'deleteMailersSection',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Mailers section deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a mailers section',
      tags: ['Mailers'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/nameservers',
    describeRoute({
      description: 'Returns an array of all nameservers belonging to the specified resolver.',
      operationId: 'getNameservers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NameserversSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of nameservers',
      tags: ['Nameserver'],
    }),
    validator('query', v.object({ resolver: v.string(), transaction_id: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/nameservers',
    describeRoute({
      description: 'Adds a new nameserver to the specified resolver.',
      operationId: 'createNameserver',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(NameserverSchema) } },
          description: 'Nameserver created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(NameserverSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a nameserver',
      tags: ['Nameserver'],
    }),
    validator(
      'query',
      v.object({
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
    ),
    validator('json', NameserverSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/nameservers/:name',
    describeRoute({
      description: 'Returns one nameserver from the specified resolver by name.',
      operationId: 'getNameserver',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NameserverSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return a nameserver',
      tags: ['Nameserver'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator('query', v.object({ resolver: v.string(), transaction_id: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/nameservers/:name',
    describeRoute({
      description: 'Replaces a nameserver in the specified resolver by name.',
      operationId: 'replaceNameserver',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NameserverSchema) } },
          description: 'Nameserver replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(NameserverSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a nameserver',
      tags: ['Nameserver'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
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
    ),
    validator('json', NameserverSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/nameservers/:name',
    describeRoute({
      description: 'Deletes a nameserver from the specified resolver by name.',
      operationId: 'deleteNameserver',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Nameserver deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a nameserver',
      tags: ['Nameserver'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/peer_entries',
    describeRoute({
      description: 'Returns an array of all peer entries belonging to the specified peer section.',
      operationId: 'getPeerEntries',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PeerEntriesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of peer entries',
      tags: ['PeerEntry'],
    }),
    validator(
      'query',
      v.object({ peer_section: v.string(), transaction_id: v.optional(v.string()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/peer_entries',
    describeRoute({
      description: 'Adds a new peer entry to the specified peer section.',
      operationId: 'createPeerEntry',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PeerEntrySchema) } },
          description: 'Peer entry created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(PeerEntrySchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a peer entry',
      tags: ['PeerEntry'],
    }),
    validator(
      'query',
      v.object({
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
    ),
    validator('json', PeerEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/peer_entries/:name',
    describeRoute({
      description: 'Returns one peer entry from the specified peer section by name.',
      operationId: 'getPeerEntry',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PeerEntrySchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return a peer entry',
      tags: ['PeerEntry'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({ peer_section: v.string(), transaction_id: v.optional(v.string()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/peer_entries/:name',
    describeRoute({
      description: 'Replaces a peer entry in the specified peer section by name.',
      operationId: 'replacePeerEntry',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PeerEntrySchema) } },
          description: 'Peer entry replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(PeerEntrySchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a peer entry',
      tags: ['PeerEntry'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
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
    ),
    validator('json', PeerEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/peer_entries/:name',
    describeRoute({
      description: 'Deletes a peer entry from the specified peer section by name.',
      operationId: 'deletePeerEntry',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Peer entry deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a peer entry',
      tags: ['PeerEntry'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/peer_section',
    describeRoute({
      description: 'Returns an array of all configured peer sections.',
      operationId: 'getPeerSections',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PeerSectionsSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of peer sections',
      tags: ['Peer'],
    }),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/peer_section',
    describeRoute({
      description: 'Adds a new peer section to the configuration file.',
      operationId: 'createPeer',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PeerSectionSchema) } },
          description: 'Peer section created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(PeerSectionSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a peer section',
      tags: ['Peer'],
    }),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    ),
    validator('json', PeerSectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/peer_section/:name',
    describeRoute({
      description: 'Returns one peer section configuration by its name.',
      operationId: 'getPeerSection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PeerSectionSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return a peer section',
      tags: ['Peer'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/peer_section/:name',
    describeRoute({
      description: 'Deletes a peer section from the configuration by its name.',
      operationId: 'deletePeer',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Peer section deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a peer section',
      tags: ['Peer'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/peers/:parent_name/binds',
    describeRoute({
      description: 'Returns all binds that are configured in specified Peer.',
      operationId: 'getAllBindPeer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BindsSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of binds',
      tags: ['Bind'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/peers/:parent_name/binds',
    describeRoute({
      description: 'Adds a new bind in the specified Peer.',
      operationId: 'createBindPeer',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(BindSchema) } },
          description: 'Bind created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(BindSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new bind',
      tags: ['Bind'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', BindSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/peers/:parent_name/binds/:name',
    describeRoute({
      description: 'Returns one bind configuration by its name in the specified Peer.',
      operationId: 'getBindPeer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BindSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one bind',
      tags: ['Bind'],
    }),
    validator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/peers/:parent_name/binds/:name',
    describeRoute({
      description: 'Replaces a bind configuration by its name in the specified Peer.',
      operationId: 'replaceBindPeer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BindSchema) } },
          description: 'Bind replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(BindSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a bind',
      tags: ['Bind'],
    }),
    validator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', BindSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/peers/:parent_name/binds/:name',
    describeRoute({
      description: 'Deletes a bind configuration by its name from the specified Peer.',
      operationId: 'deleteBindPeer',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Bind deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a bind',
      tags: ['Bind'],
    }),
    validator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/peers/:parent_name/log_targets',
    describeRoute({
      description: 'Returns all Log Targets that are configured in specified Peer.',
      operationId: 'getAllLogTargetPeer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LogTargetsSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all Log Targets',
      tags: ['LogTarget'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/peers/:parent_name/log_targets',
    describeRoute({
      description:
        'Replaces a whole list of Log Targets with the list given in parameter for the specified Peer.',
      operationId: 'replaceAllLogTargetPeer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LogTargetsSchema) } },
          description: 'All Log Targets replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(LogTargetsSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Log Target list',
      tags: ['LogTarget'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', LogTargetsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/peers/:parent_name/log_targets/:index',
    describeRoute({
      description: 'Returns one Log Target configuration by its index in the specified Peer.',
      operationId: 'getLogTargetPeer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LogTargetSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one Log Target',
      tags: ['LogTarget'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/peers/:parent_name/log_targets/:index',
    describeRoute({
      description: 'Replaces a Log Target configuration by its index in the specified Peer.',
      operationId: 'replaceLogTargetPeer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LogTargetSchema) } },
          description: 'Log Target replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(LogTargetSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a Log Target',
      tags: ['LogTarget'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/peers/:parent_name/log_targets/:index',
    describeRoute({
      description: 'Adds a new Log Target of the specified type in the specified Peer.',
      operationId: 'createLogTargetPeer',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LogTargetSchema) } },
          description: 'Log Target created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(LogTargetSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new Log Target',
      tags: ['LogTarget'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/peers/:parent_name/log_targets/:index',
    describeRoute({
      description: 'Deletes a Log Target configuration by its index from the specified Peer.',
      operationId: 'deleteLogTargetPeer',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Log Target deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a Log Target',
      tags: ['LogTarget'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/peers/:parent_name/servers',
    describeRoute({
      description: 'Returns all servers that are configured in specified Peer.',
      operationId: 'getAllServerPeer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServersSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of servers',
      tags: ['Server'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/peers/:parent_name/servers',
    describeRoute({
      description: 'Adds a new server in the specified Peer.',
      operationId: 'createServerPeer',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ServerSchema) } },
          description: 'Server created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(ServerSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new server',
      tags: ['Server'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', ServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/peers/:parent_name/servers/:name',
    describeRoute({
      description: 'Returns one server configuration by its name in the specified Peer.',
      operationId: 'getServerPeer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServerSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one server',
      tags: ['Server'],
    }),
    validator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/peers/:parent_name/servers/:name',
    describeRoute({
      description: 'Replaces a server configuration by its name in the specified Peer.',
      operationId: 'replaceServerPeer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServerSchema) } },
          description: 'Server replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(ServerSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a server',
      tags: ['Server'],
    }),
    validator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', ServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/peers/:parent_name/servers/:name',
    describeRoute({
      description: 'Deletes a server configuration by its name from the specified Peer.',
      operationId: 'deleteServerPeer',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Server deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a server',
      tags: ['Server'],
    }),
    validator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/peers/:parent_name/tables',
    describeRoute({
      description: 'Returns all tables that are configured in specified peers section.',
      operationId: 'getTables',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TablesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of tables',
      tags: ['Table'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/peers/:parent_name/tables',
    describeRoute({
      description: 'Adds a new table in the specified peers section.',
      operationId: 'createTable',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(TableSchema) } },
          description: 'Table created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(TableSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new table',
      tags: ['Table'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', TableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/peers/:parent_name/tables/:name',
    describeRoute({
      description: 'Returns one table configuration by its name in the specified peers section.',
      operationId: 'getTable',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TableSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one table',
      tags: ['Table'],
    }),
    validator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/peers/:parent_name/tables/:name',
    describeRoute({
      description: 'Replaces a table configuration by its name in the specified peers section.',
      operationId: 'replaceTable',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TableSchema) } },
          description: 'Table replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(TableSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a table',
      tags: ['Table'],
    }),
    validator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', TableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/peers/:parent_name/tables/:name',
    describeRoute({
      description: 'Deletes a table configuration by its name from the specified peers section.',
      operationId: 'deleteTable',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Table deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a table',
      tags: ['Table'],
    }),
    validator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/raw',
    describeRoute({
      description: 'Returns HAProxy configuration file in plain text format.',
      operationId: 'getHAProxyConfiguration',
      responses: {
        '200': {
          content: { 'text/plain': { schema: resolver(v.string()) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Checksum': {
              description: 'Configuration file md5 checksum',
              schema: { type: 'string' },
            },
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return HAProxy configuration as a plain text',
      tags: ['Configuration'],
    }),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/raw',
    describeRoute({
      description: 'Push a new haproxy configuration file in plain text format.',
      operationId: 'postHAProxyConfiguration',
      responses: {
        '201': {
          content: { 'text/plain': { schema: resolver(v.string()) } },
          description: 'New HAProxy configuration pushed',
          headers: {
            'Configuration-Checksum': {
              description: 'Configuration file md5 checksum',
              schema: { type: 'string' },
            },
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '202': {
          content: { 'text/plain': { schema: resolver(v.string()) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Configuration-Checksum': {
              description: 'Configuration file md5 checksum',
              schema: { type: 'string' },
            },
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Push new haproxy configuration',
      tags: ['Configuration'],
    }),
    validator(
      'query',
      v.object({
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    ),
    validator('header', v.partial(v.object({ 'x-runtime-actions': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/resolvers',
    describeRoute({
      description: 'Returns an array of all configured resolvers.',
      operationId: 'getResolvers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ResolversSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of resolvers',
      tags: ['Resolver'],
    }),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/resolvers',
    describeRoute({
      description: 'Adds a new resolver to the configuration file.',
      operationId: 'createResolver',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ResolverSchema) } },
          description: 'Resolver created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(ResolverSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a resolver',
      tags: ['Resolver'],
    }),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    ),
    validator('json', ResolverSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/resolvers/:name',
    describeRoute({
      description: 'Returns one resolver configuration by its name.',
      operationId: 'getResolver',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ResolverSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return a resolver',
      tags: ['Resolver'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/resolvers/:name',
    describeRoute({
      description: 'Replaces a resolver configuration by its name.',
      operationId: 'replaceResolver',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ResolverSchema) } },
          description: 'Resolver replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(ResolverSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a resolver',
      tags: ['Resolver'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    ),
    validator('json', ResolverSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/resolvers/:name',
    describeRoute({
      description: 'Deletes a resolver from the configuration by its name.',
      operationId: 'deleteResolver',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Resolver deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a resolver',
      tags: ['Resolver'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/rings',
    describeRoute({
      description: 'Returns an array of all configured rings.',
      operationId: 'getRings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RingsSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of rings',
      tags: ['Ring'],
    }),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/rings',
    describeRoute({
      description: 'Adds a new ring to the configuration file.',
      operationId: 'createRing',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(RingSchema) } },
          description: 'Ring created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(RingSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a ring',
      tags: ['Ring'],
    }),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    ),
    validator('json', RingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/rings/:name',
    describeRoute({
      description: 'Returns one ring configuration by its name.',
      operationId: 'getRing',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RingSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return a ring',
      tags: ['Ring'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/rings/:name',
    describeRoute({
      description: 'Replaces a ring configuration by its name.',
      operationId: 'replaceRing',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RingSchema) } },
          description: 'Ring replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(RingSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a ring',
      tags: ['Ring'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    ),
    validator('json', RingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/rings/:name',
    describeRoute({
      description: 'Deletes a ring from the configuration by its name.',
      operationId: 'deleteRing',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Ring deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a ring',
      tags: ['Ring'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/rings/:parent_name/servers',
    describeRoute({
      description: 'Returns all servers that are configured in specified Ring.',
      operationId: 'getAllServerRing',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServersSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of servers',
      tags: ['Server'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/rings/:parent_name/servers',
    describeRoute({
      description: 'Adds a new server in the specified Ring.',
      operationId: 'createServerRing',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ServerSchema) } },
          description: 'Server created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(ServerSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new server',
      tags: ['Server'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', ServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/rings/:parent_name/servers/:name',
    describeRoute({
      description: 'Returns one server configuration by its name in the specified Ring.',
      operationId: 'getServerRing',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServerSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one server',
      tags: ['Server'],
    }),
    validator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/rings/:parent_name/servers/:name',
    describeRoute({
      description: 'Replaces a server configuration by its name in the specified Ring.',
      operationId: 'replaceServerRing',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServerSchema) } },
          description: 'Server replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(ServerSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a server',
      tags: ['Server'],
    }),
    validator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', ServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/rings/:parent_name/servers/:name',
    describeRoute({
      description: 'Deletes a server configuration by its name from the specified Ring.',
      operationId: 'deleteServerRing',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Server deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a server',
      tags: ['Server'],
    }),
    validator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/traces',
    describeRoute({
      description: 'Return the traces section contents.',
      operationId: 'getTraces',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TracesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return the traces configuration',
      tags: ['Traces'],
    }),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/traces',
    describeRoute({
      description: 'Replace the traces section contents',
      operationId: 'replaceTraces',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TracesSchema) } },
          description: 'Traces configuration replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(TracesSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace the traces configuration',
      tags: ['Traces'],
    }),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    ),
    validator('json', TracesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/traces',
    describeRoute({
      description: 'Create the traces section.',
      operationId: 'createTraces',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(TracesSchema) } },
          description: 'Traces configuration created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(TracesSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a traces configuration',
      tags: ['Traces'],
    }),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', TracesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/traces',
    describeRoute({
      description: 'Delete the whole traces section.',
      operationId: 'deleteTraces',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Traces configuration deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete the traces configuration',
      tags: ['Traces'],
    }),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/traces/entries',
    describeRoute({
      description:
        'Adds a new trace entry into the traces section. The traces section will be created if needed.',
      operationId: 'createTraceEntry',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(TraceEntrySchema) } },
          description: 'Trace entry created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(TraceEntrySchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new trace entry',
      tags: ['Traces'],
    }),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', TraceEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/traces/entries',
    describeRoute({
      description: 'Deletes a trace entry from the traces section.',
      operationId: 'deleteTraceEntry',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Trace entry deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a trace entry',
      tags: ['Traces'],
    }),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', TraceEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/userlists',
    describeRoute({
      description: 'Returns an array of all configured userlists.',
      operationId: 'getUserlists',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserlistsSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of userlists',
      tags: ['Userlist'],
    }),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/userlists',
    describeRoute({
      description: 'Adds a new userlist to the configuration file.',
      operationId: 'createUserlist',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(UserlistSchema) } },
          description: 'Userlist created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(UserlistSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a userlist',
      tags: ['Userlist'],
    }),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    ),
    validator('json', UserlistSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/userlists/:name',
    describeRoute({
      description: 'Returns one userlist configuration by its name.',
      operationId: 'getUserlist',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserlistSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return a userlist',
      tags: ['Userlist'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/userlists/:name',
    describeRoute({
      description: 'Deletes a userlist from the configuration by its name.',
      operationId: 'deleteUserlist',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Userlist deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a userlist',
      tags: ['Userlist'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/users',
    describeRoute({
      description: 'Returns an array of all users belonging to the specified userlist.',
      operationId: 'getUsers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UsersSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of users',
      tags: ['User'],
    }),
    validator('query', v.object({ userlist: v.string(), transaction_id: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/users',
    describeRoute({
      description: 'Adds a new user to the specified userlist.',
      operationId: 'createUser',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: 'User created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a user',
      tags: ['User'],
    }),
    validator(
      'query',
      v.object({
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
    ),
    validator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/users/:username',
    describeRoute({
      description: 'Returns one user from the specified userlist by username.',
      operationId: 'getUser',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return a user',
      tags: ['User'],
    }),
    validator('param', v.object({ username: v.string() })),
    validator('query', v.object({ userlist: v.string(), transaction_id: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/users/:username',
    describeRoute({
      description: 'Replaces a user in the specified userlist by username.',
      operationId: 'replaceUser',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: 'User replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a user',
      tags: ['User'],
    }),
    validator('param', v.object({ username: v.string() })),
    validator(
      'query',
      v.object({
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
    ),
    validator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/users/:username',
    describeRoute({
      description: 'Deletes a user from the specified userlist by username.',
      operationId: 'deleteUser',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'User deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a user',
      tags: ['User'],
    }),
    validator('param', v.object({ username: v.string() })),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/version',
    describeRoute({
      description: 'Returns the current HAProxy configuration file version.',
      operationId: 'getConfigurationVersion',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.pipe(v.number(), v.integer())) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return HAProxy configuration version',
      tags: ['Configuration'],
    }),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/reloads',
    describeRoute({
      description: 'Returns a list of HAProxy reloads.',
      operationId: 'getReloads',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ReloadsSchema) } },
          description: 'Success',
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return list of HAProxy Reloads.',
      tags: ['Reloads'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/reloads/:id',
    describeRoute({
      description: 'Returns one HAProxy reload status.',
      operationId: 'getReload',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ReloadSchema) } },
          description: 'Successful operation',
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one HAProxy reload status',
      tags: ['Reloads'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}-\d+$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime',
    describeRoute({
      description:
        'Returns a list of endpoints to be used for advanced runtime settings of HAProxy objects.',
      operationId: 'getRuntimeEndpoints',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndpointsSchema) } },
          description: 'Success',
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return list of HAProxy advanced runtime endpoints',
      tags: ['Discovery'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/acls',
    describeRoute({
      description: 'Returns all ACL files using the runtime socket.',
      operationId: 'getAllRuntimeAclFiles',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AclFilesSchema) } },
          description: 'Successful operation',
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all ACL files',
      tags: ['ACL Runtime'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/acls/:id',
    describeRoute({
      description: 'Returns an ACL file by id using the runtime socket.',
      operationId: 'getRuntimeAclFile',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AclFileSchema) } },
          description: 'Successful operation',
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return an ACL file',
      tags: ['ACL Runtime'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/acls/:parent_name/entries',
    describeRoute({
      description: 'Returns an ACL runtime setting using the runtime socket.',
      operationId: 'getAllRuntimeAclFileEntries',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AclFilesEntriesSchema) } },
          description: 'Successful operation',
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return ACL entries',
      tags: ['ACL Runtime'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/runtime/acls/:parent_name/entries',
    describeRoute({
      description: 'Adds a new ACL payload.',
      operationId: 'addPayloadRuntimeACL',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AclFilesEntriesSchema) } },
          description: 'ACL payload added',
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new ACL payload',
      tags: ['ACL Runtime'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('json', AclFilesEntriesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/runtime/acls/:parent_name/entries',
    describeRoute({
      description: 'Adds an entry into the ACL file using the runtime socket.',
      operationId: 'createRuntimeAclFileEntry',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AclFileEntrySchema) } },
          description: 'ACL entry created',
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add entry to an ACL file',
      tags: ['ACL Runtime'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('json', AclFileEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/acls/:parent_name/entries/:id',
    describeRoute({
      description: 'Returns the ACL entry by its ID using the runtime socket.',
      operationId: 'getRuntimeAclFileEntry',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AclFileEntrySchema) } },
          description: 'Successful operation',
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return an ACL entry',
      tags: ['ACL Runtime'],
    }),
    validator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        id: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/runtime/acls/:parent_name/entries/:id',
    describeRoute({
      description: 'Deletes the entry from the ACL by its value using the runtime socket.',
      operationId: 'deleteRuntimeAclFileEntry',
      responses: {
        '204': { description: 'Successful operation' },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete an ACL entry',
      tags: ['ACL Runtime'],
    }),
    validator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        id: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/acme',
    describeRoute({
      description: 'Returns the status of each managed ACME certificate.',
      operationId: 'getAcmeStatus',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AcmeStatusSchema) } },
          description: 'Successful operation',
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'ACME Status',
      tags: ['AcmeRuntime'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/runtime/acme',
    describeRoute({
      description: 'Force renewal of an ACME certificate.',
      operationId: 'renewAcmeCertificate',
      responses: {
        '200': { description: 'Operation started' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Renew ACME certificate',
      tags: ['AcmeRuntime'],
    }),
    validator(
      'query',
      v.object({ certificate: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/backends/:parent_name/servers',
    describeRoute({
      description: "Returns an array of all servers' runtime settings.",
      operationId: 'getAllRuntimeServer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RuntimeServersSchema) } },
          description: 'Successful operation',
        },
        default: DefaultErrorResponse,
      },
      summary: "Return an array of runtime servers' settings",
      tags: ['Server'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/runtime/backends/:parent_name/servers',
    describeRoute({
      description: 'Adds a new server to the specified backend',
      operationId: 'addRuntimeServer',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(RuntimeAddServerSchema) } },
          description: 'Server added',
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Adds a new server to a backend',
      tags: ['Server'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('json', RuntimeAddServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/backends/:parent_name/servers/:name',
    describeRoute({
      description: "Returns one server runtime settings by it's name in the specified backend.",
      operationId: 'getRuntimeServer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RuntimeServerSchema) } },
          description: 'Successful operation',
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one server runtime settings',
      tags: ['Server'],
    }),
    validator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/runtime/backends/:parent_name/servers/:name',
    describeRoute({
      description: "Replaces a server transient settings by it's name in the specified backend.",
      operationId: 'replaceRuntimeServer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RuntimeServerSchema) } },
          description: 'Server transient settings replaced',
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace server transient settings',
      tags: ['Server'],
    }),
    validator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    validator('json', RuntimeServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/runtime/backends/:parent_name/servers/:name',
    describeRoute({
      description: 'Deletes a server from the specified backend',
      operationId: 'deleteRuntimeServer',
      responses: {
        '204': { description: 'Server deleted' },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Deletes a server from a backend',
      tags: ['Server'],
    }),
    validator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/info',
    describeRoute({
      description: 'Return HAProxy process information',
      operationId: 'getHaproxyProcessInfo',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProcessInfoSchema) } },
          description: 'Success',
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return HAProxy process information',
      tags: ['Information'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/maps',
    describeRoute({
      description: 'Returns runtime map files.',
      operationId: 'getAllRuntimeMapFiles',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MapsSchema) } },
          description: 'Successful operation',
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return runtime map files',
      tags: ['Maps'],
    }),
    validator(
      'query',
      v.object({
        include_unmanaged: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/maps/:name',
    describeRoute({
      description: 'Returns one runtime map file.',
      operationId: 'getOneRuntimeMap',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MapSchema) } },
          description: 'Successful operation',
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one runtime map file',
      tags: ['Maps'],
    }),
    validator('param', v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/runtime/maps/:name',
    describeRoute({
      description: 'Adds a new map payload.',
      operationId: 'addPayloadRuntimeMap',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(MapEntriesSchema) } },
          description: 'Map payload added',
        },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new map payload',
      tags: ['Maps'],
    }),
    validator('param', v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
    validator(
      'query',
      v.object({
        force_sync: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', MapEntriesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/runtime/maps/:name',
    describeRoute({
      description: 'Remove all map entries from the map file.',
      operationId: 'clearRuntimeMap',
      responses: {
        '204': { description: 'All map entries deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Remove all map entries from the map file',
      tags: ['Maps'],
    }),
    validator('param', v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/maps/:parent_name/entries',
    describeRoute({
      description: 'Returns an array of all entries in a given runtime map file.',
      operationId: 'showRuntimeMap',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MapEntriesSchema) } },
          description: 'Successful operation',
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one map runtime entries',
      tags: ['Maps'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/runtime/maps/:parent_name/entries',
    describeRoute({
      description: 'Atomically replaces all entries in a runtime map.',
      operationId: 'replaceRuntimeMapEntries',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MapEntriesSchema) } },
          description: 'Runtime map entries replaced',
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace all entries in a runtime map',
      tags: ['Maps'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        force_sync: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', MapEntriesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/runtime/maps/:parent_name/entries',
    describeRoute({
      description: 'Adds an entry into the map file.',
      operationId: 'addMapEntry',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(MapEntrySchema) } },
          description: 'Map entry created',
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Adds an entry into the map file',
      tags: ['Maps'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
        force_sync: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', MapEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/maps/:parent_name/entries/:id',
    describeRoute({
      description: "Returns one map runtime setting by it's id.",
      operationId: 'getRuntimeMapEntry',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MapEntrySchema) } },
          description: 'Successful operation',
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one map runtime setting',
      tags: ['Maps'],
    }),
    validator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        id: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/runtime/maps/:parent_name/entries/:id',
    describeRoute({
      description: 'Replaces the value corresponding to each id in a map.',
      operationId: 'replaceRuntimeMapEntry',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MapEntrySchema) } },
          description: 'Map value replaced',
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace the value corresponding to each id in a map',
      tags: ['Maps'],
    }),
    validator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        id: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    validator(
      'query',
      v.object({
        force_sync: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', v.object({ value: v.pipe(v.string(), v.description('Map value')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/runtime/maps/:parent_name/entries/:id',
    describeRoute({
      description: 'Delete all the map entries from the map by its id.',
      operationId: 'deleteRuntimeMapEntry',
      responses: {
        '204': { description: 'Map key/value deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Deletes all the map entries from the map by its id',
      tags: ['Maps'],
    }),
    validator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        id: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    validator(
      'query',
      v.object({
        force_sync: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/ssl_ca_files',
    describeRoute({
      description: 'Returns all SSL CA files using the runtime socket.',
      operationId: 'getAllCaFiles',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SslCaFilesSchema) } },
          description: 'Successful operation',
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all SSL CA files',
      tags: ['SSLRuntime'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/runtime/ssl_ca_files',
    describeRoute({
      description: 'Creates a new SSL CA file using the runtime socket.',
      operationId: 'createCaFile',
      responses: {
        '201': { description: 'SSL CA file created' },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Creates a new SSL CA file',
      tags: ['SSLRuntime'],
    }),
    validator(
      'form',
      v.object({ file_upload: v.pipe(v.file(), v.description('CA certificate file')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/ssl_ca_files/:name',
    describeRoute({
      description: 'Returns an SSL CA file by name using the runtime socket.',
      operationId: 'getCaFile',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SslCaFileSchema) } },
          description: 'Successful operation',
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return an SSL CA file',
      tags: ['SSLRuntime'],
    }),
    validator('param', v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/runtime/ssl_ca_files/:name',
    describeRoute({
      description: 'Replace the contents of a CA file using the runtime socket.',
      operationId: 'setCaFile',
      responses: {
        '200': { description: 'SSL CA payload added' },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Update the contents of a CA file',
      tags: ['SSLRuntime'],
    }),
    validator('param', v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
    validator('form', v.object({ file_upload: v.file() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/runtime/ssl_ca_files/:name',
    describeRoute({
      description: 'Deletes a CA file',
      operationId: 'deleteCaFile',
      responses: {
        '204': { description: 'SSL CA deleted' },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Deletes a CA file',
      tags: ['SSLRuntime'],
    }),
    validator('param', v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/runtime/ssl_ca_files/:name/entries',
    describeRoute({
      description: 'Adds an entry to an existing CA file using the runtime socket.',
      operationId: 'addCaEntry',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SslCertificateSchema) } },
          description: 'Successful operation',
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a certificate to a CA file',
      tags: ['SSLRuntime'],
    }),
    validator('param', v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
    validator(
      'form',
      v.object({ file_upload: v.pipe(v.file(), v.description('Payload of the cert entry')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/ssl_ca_files/:name/entries/:index',
    describeRoute({
      description: 'Returns an SSL CA file cert entry.',
      operationId: 'getCaEntry',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SslCertificateSchema) } },
          description: 'Successful operation',
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return an SSL CA file cert entry',
      tags: ['SSLRuntime'],
    }),
    validator(
      'param',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/ssl_certs',
    describeRoute({
      description: 'Returns certificate files descriptions from runtime.',
      operationId: 'getAllCerts',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SslCertificatesSchema) } },
          description: 'Successful operation',
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return a list of SSL certificate files',
      tags: ['SSLRuntime'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/runtime/ssl_certs',
    describeRoute({
      description: 'Creates a new SSL certificate file using the runtime socket.',
      operationId: 'createCert',
      responses: {
        '201': { description: 'Certificate created' },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Create a new SSL certificate file',
      tags: ['SSLRuntime'],
    }),
    validator(
      'form',
      v.object({ file_upload: v.pipe(v.file(), v.description('Certificate file')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/ssl_certs/:name',
    describeRoute({
      description: 'Returns one structured certificate using the runtime socket.',
      operationId: 'getCert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SslCertificateSchema) } },
          description: 'Successful operation',
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return one structured certificate',
      tags: ['SSLRuntime'],
    }),
    validator('param', v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/runtime/ssl_certs/:name',
    describeRoute({
      description: 'Sets a certificate payload using the runtime socket.',
      operationId: 'replaceCert',
      responses: {
        '200': { description: 'File updated' },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace the contents of a certificate',
      tags: ['SSLRuntime'],
    }),
    validator('param', v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
    validator('form', v.object({ file_upload: v.file() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/runtime/ssl_certs/:name',
    describeRoute({
      description: 'Deletes a certificate using the runtime socket.',
      operationId: 'deleteCert',
      responses: {
        '204': { description: 'File deleted' },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a certificate',
      tags: ['SSLRuntime'],
    }),
    validator('param', v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/ssl_crl_files',
    describeRoute({
      description: 'Returns all the certificate revocation list files using the runtime socket.',
      operationId: 'getAllCrl',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SslCrlsSchema) } },
          description: 'Successful operation',
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of all the CRL files',
      tags: ['SSLRuntime'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/runtime/ssl_crl_files',
    describeRoute({
      description: 'Creates a new CRL file with its contents using the runtime socket.',
      operationId: 'createCrl',
      responses: {
        '201': { description: 'CRL file created' },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Create a new CRL file',
      tags: ['SSLRuntime'],
    }),
    validator('form', v.object({ file_upload: v.pipe(v.file(), v.description('CRL file')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/ssl_crl_files/:name',
    describeRoute({
      description: 'Returns one or all entries in a CRL file using the runtime socket.',
      operationId: 'getCrl',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SslCrlEntriesSchema) } },
          description: 'Successful operation',
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Get the contents of a CRL file',
      tags: ['SSLRuntime'],
    }),
    validator('param', v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/runtime/ssl_crl_files/:name',
    describeRoute({
      description: 'Replaces the contents of a CRL file using the runtime socket.',
      operationId: 'replaceCrl',
      responses: {
        '200': { description: 'File modified' },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace the contents of a CRL file',
      tags: ['SSLRuntime'],
    }),
    validator('param', v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
    validator(
      'form',
      v.object({ file_upload: v.pipe(v.file(), v.description('CRL file contents')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/runtime/ssl_crl_files/:name',
    describeRoute({
      description: 'Deletes a CRL file using the runtime socket.',
      operationId: 'deleteCrl',
      responses: {
        '204': { description: 'File deleted' },
        '400': BadRequestResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a CRL file',
      tags: ['SSLRuntime'],
    }),
    validator('param', v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/ssl_crt_lists',
    describeRoute({
      description: 'Returns an array of crt-list file descriptions from runtime.',
      operationId: 'getAllCrtLists',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SslCrtListsSchema) } },
          description: 'Successful operation',
        },
        default: DefaultErrorResponse,
      },
      summary: 'Get the list of all crt-list files',
      tags: ['SSLRuntime'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/ssl_crt_lists/entries',
    describeRoute({
      description:
        'Returns an array of entries present inside the given crt-list file. Their index can be used to delete them.',
      operationId: 'getAllCrtListEntries',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SslCrtListEntriesSchema) } },
          description: 'Successful operation',
        },
        default: DefaultErrorResponse,
      },
      summary: 'Get all the entries inside a crt-list',
      tags: ['SSLRuntime'],
    }),
    validator('query', v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/runtime/ssl_crt_lists/entries',
    describeRoute({
      description: 'Appends an entry to the given crt-list using the runtime socket.',
      operationId: 'addCrtListEntry',
      responses: {
        '201': { description: 'Successful operation' },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add an entry into a crt-list',
      tags: ['SSLRuntime'],
    }),
    validator('query', v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
    validator('json', SslCrtListEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/runtime/ssl_crt_lists/entries',
    describeRoute({
      description: 'Deletes a single entry from the given crt-list using the runtime socket.',
      operationId: 'deleteCrtListEntry',
      responses: {
        '204': { description: 'Successful operation' },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete an entry from a crt-list',
      tags: ['SSLRuntime'],
    }),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/stick_tables',
    describeRoute({
      description: 'Returns an array of all stick tables.',
      operationId: 'getStickTables',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StickTablesSchema) } },
          description: 'Successful operation',
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return Stick Tables',
      tags: ['StickTable'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/stick_tables/:name',
    describeRoute({
      description: 'Returns one stick table from runtime.',
      operationId: 'getStickTable',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StickTableSchema) } },
          description: 'Successful operation',
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return Stick Table',
      tags: ['StickTable'],
    }),
    validator('param', v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/stick_tables/:parent_name/entries',
    describeRoute({
      description: 'Returns an array of all entries in a given stick tables.',
      operationId: 'getStickTableEntries',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StickTableEntriesSchema) } },
          description: 'Successful operation',
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return Stick Table Entries',
      tags: ['StickTable'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/runtime/stick_tables/:parent_name/entries',
    describeRoute({
      description: 'Create or update a stick-table entry in the table.',
      operationId: 'setStickTableEntries',
      responses: { '204': { description: 'Successful operation' }, default: DefaultErrorResponse },
      summary: 'Set Entry to Stick Table',
      tags: ['StickTable'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'json',
      v.object({
        data_type: StickTableEntrySchema,
        key: v.pipe(v.string(), v.regex(/^[^\r\n;#]+$/)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/sites',
    describeRoute({
      description: 'Returns an array of all configured sites.',
      operationId: 'getSites',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SitesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of sites',
      tags: ['Sites'],
    }),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/sites',
    describeRoute({
      description: 'Adds a new site to the configuration file.',
      operationId: 'createSite',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SiteSchema) } },
          description: 'Site created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(SiteSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a site',
      tags: ['Sites'],
    }),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', SiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/sites/:name',
    describeRoute({
      description: "Returns one site configuration by it's name.",
      operationId: 'getSite',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SiteSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return a site',
      tags: ['Sites'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/sites/:name',
    describeRoute({
      description: "Replaces a site configuration by it's name.",
      operationId: 'replaceSite',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SiteSchema) } },
          description: 'Site replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(SiteSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a site',
      tags: ['Sites'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', SiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/sites/:name',
    describeRoute({
      description: "Deletes a site from the configuration by it's name.",
      operationId: 'deleteSite',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Site deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a site',
      tags: ['Sites'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe',
    describeRoute({
      description: 'Returns a list of endpoints to be used for SPOE settings of HAProxy.',
      operationId: 'getSpoeEndpoints',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndpointsSchema) } },
          description: 'Success',
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return list of HAProxy SPOE endpoints',
      tags: ['Discovery'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/:parent_name/version',
    describeRoute({
      description: 'Returns SPOE configuration version.',
      operationId: 'getSpoeConfigurationVersion',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.pipe(v.number(), v.integer())) } },
          description: 'SPOE configuration version',
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return a SPOE configuration version',
      tags: ['Spoe'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/spoe_files',
    describeRoute({
      description: 'Returns all available SPOE files.',
      operationId: 'getAllSpoeFiles',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SpoeFilesSchema) } },
          description: 'Successful operation',
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return all available SPOE files',
      tags: ['Spoe'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/spoe/spoe_files',
    describeRoute({
      description: 'Creates SPOE file with its entries.',
      operationId: 'createSpoe',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(v.string()) } },
          description: 'SPOE file created with its entries',
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Creates SPOE file with its entries',
      tags: ['Spoe'],
    }),
    validator(
      'form',
      v.partial(
        v.object({ file_upload: v.pipe(v.file(), v.description('The spoe file to upload')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:name',
    describeRoute({
      description: 'Returns one SPOE file.',
      operationId: 'getOneSpoeFile',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ data: v.string() }))) },
          },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Spoe configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one SPOE file',
      tags: ['Spoe'],
    }),
    validator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/spoe/spoe_files/:name',
    describeRoute({
      description: 'Deletes SPOE file.',
      operationId: 'deleteSpoeFile',
      responses: {
        '204': { description: 'SPOE file deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete SPOE file',
      tags: ['Spoe'],
    }),
    validator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes',
    describeRoute({
      description: 'Returns an array of all configured spoe scopes.',
      operationId: 'getAllSpoeScope',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SpoeScopesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Spoe configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of spoe scopes',
      tags: ['Spoe'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes',
    describeRoute({
      description: 'Adds a new spoe scope.',
      operationId: 'createSpoeScope',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SpoeScopeSchema) } },
          description: 'Spoe scope created',
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new spoe scope',
      tags: ['Spoe'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.partial(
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
    ),
    validator('json', SpoeScopeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:name',
    describeRoute({
      description: 'Returns one SPOE scope in one SPOE file.',
      operationId: 'getSpoeScope',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SpoeScopeSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Spoe configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one SPOE scope',
      tags: ['Spoe'],
    }),
    validator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        name: v.string(),
      }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:name',
    describeRoute({
      description: 'Deletes a SPOE scope from the configuration file.',
      operationId: 'deleteSpoeScope',
      responses: {
        '204': { description: 'Spoe scope deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a SPOE scope',
      tags: ['Spoe'],
    }),
    validator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        name: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/agents',
    describeRoute({
      description: 'Returns an array of all configured spoe agents in one scope.',
      operationId: 'getAllSpoeAgent',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SpoeAgentsSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Spoe configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of spoe agents in one scope',
      tags: ['Spoe'],
    }),
    validator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
      }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/agents',
    describeRoute({
      description: 'Adds a new spoe agent to the spoe scope.',
      operationId: 'createSpoeAgent',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SpoeAgentSchema) } },
          description: 'Spoe agent created',
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new spoe agent to scope',
      tags: ['Spoe'],
    }),
    validator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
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
    ),
    validator('json', SpoeAgentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/agents/:name',
    describeRoute({
      description: 'Returns one spoe agent configuration in one SPOE scope.',
      operationId: 'getSpoeAgent',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SpoeAgentSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Spoe configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return a spoe agent',
      tags: ['Spoe'],
    }),
    validator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        name: v.string(),
      }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/agents/:name',
    describeRoute({
      description: 'Replaces a SPOE agent configuration in one SPOE scope.',
      operationId: 'replaceSpoeAgent',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SpoeAgentSchema) } },
          description: 'Spoe agent replaced',
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a SPOE agent',
      tags: ['Spoe'],
    }),
    validator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        name: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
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
    ),
    validator('json', SpoeAgentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/agents/:name',
    describeRoute({
      description: 'Deletes a SPOE agent from the configuration in one SPOE scope.',
      operationId: 'deleteSpoeAgent',
      responses: {
        '204': { description: 'Spoe agent deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a SPOE agent',
      tags: ['Spoe'],
    }),
    validator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        name: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/groups',
    describeRoute({
      description: 'Returns an array of all configured SPOE groups in one SPOE scope.',
      operationId: 'getAllSpoeGroup',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SpoeGroupsSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Spoe configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of SPOE groups',
      tags: ['Spoe'],
    }),
    validator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
      }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/groups',
    describeRoute({
      description: 'Adds a new SPOE groups to the SPOE scope.',
      operationId: 'createSpoeGroup',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SpoeGroupSchema) } },
          description: 'Spoe groups created',
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new SPOE groups',
      tags: ['Spoe'],
    }),
    validator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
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
    ),
    validator('json', SpoeGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/groups/:name',
    describeRoute({
      description: 'Returns one SPOE groups configuration in one SPOE scope.',
      operationId: 'getSpoeGroup',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SpoeGroupSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Spoe configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return a SPOE groups',
      tags: ['Spoe'],
    }),
    validator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        name: v.string(),
      }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/groups/:name',
    describeRoute({
      description: 'Replaces a SPOE groups configuration in one SPOE scope.',
      operationId: 'replaceSpoeGroup',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SpoeGroupSchema) } },
          description: 'Spoe groups replaced',
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a SPOE groups',
      tags: ['Spoe'],
    }),
    validator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        name: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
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
    ),
    validator('json', SpoeGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/groups/:name',
    describeRoute({
      description: 'Deletes a SPOE groups from the one SPOE scope.',
      operationId: 'deleteSpoeGroup',
      responses: {
        '204': { description: 'Spoe group deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a SPOE groups',
      tags: ['Spoe'],
    }),
    validator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        name: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/messages',
    describeRoute({
      description: 'Returns an array of all configured spoe messages in one scope.',
      operationId: 'getAllSpoeMessage',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SpoeMessagesSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Spoe configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return an array of spoe messages in one scope',
      tags: ['Spoe'],
    }),
    validator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
      }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/messages',
    describeRoute({
      description: 'Adds a new spoe message to the spoe scope.',
      operationId: 'createSpoeMessage',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SpoeMessageSchema) } },
          description: 'Spoe message created',
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Add a new spoe message to scope',
      tags: ['Spoe'],
    }),
    validator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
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
    ),
    validator('json', SpoeMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/messages/:name',
    describeRoute({
      description: 'Returns one spoe message configuration in SPOE scope.',
      operationId: 'getSpoeMessage',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SpoeMessageSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Spoe configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return a spoe message',
      tags: ['Spoe'],
    }),
    validator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        name: v.string(),
      }),
    ),
    validator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/messages/:name',
    describeRoute({
      description: 'Replaces a spoe message configuration in one SPOE scope.',
      operationId: 'replaceSpoeMessage',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SpoeMessageSchema) } },
          description: 'Spoe message replaced',
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a spoe message',
      tags: ['Spoe'],
    }),
    validator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        name: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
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
    ),
    validator('json', SpoeMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/messages/:name',
    describeRoute({
      description: 'Deletes a spoe message from the SPOE scope.',
      operationId: 'deleteSpoeMessage',
      responses: {
        '204': { description: 'Spoe message deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a spoe message',
      tags: ['Spoe'],
    }),
    validator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        name: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/transactions',
    describeRoute({
      description:
        'Returns a list of SPOE configuration transactions. Transactions can be filtered by their status.',
      operationId: 'getAllSpoeTransaction',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SpoeTransactionsSchema) } },
          description: 'Success',
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return list of SPOE configuration transactions.',
      tags: ['SpoeTransactions'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator('query', v.partial(v.object({ status: v.picklist(['failed', 'in_progress']) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/spoe/spoe_files/:parent_name/transactions',
    describeRoute({
      description: "Starts a new transaction and returns it's id",
      operationId: 'startSpoeTransaction',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SpoeTransactionSchema) } },
          description: 'Transaction started',
        },
        '429': TooManyRequestsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Start a new transaction',
      tags: ['SpoeTransactions'],
    }),
    validator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    validator(
      'query',
      v.object({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/transactions/:id',
    describeRoute({
      description: 'Returns one SPOE configuration transactions.',
      operationId: 'getSpoeTransaction',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SpoeTransactionSchema) } },
          description: 'Successful operation',
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one SPOE configuration transactions',
      tags: ['SpoeTransactions'],
    }),
    validator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/spoe/spoe_files/:parent_name/transactions/:id',
    describeRoute({
      description: 'Commit transaction, execute all operations in transaction and return msg',
      operationId: 'commitSpoeTransaction',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SpoeTransactionSchema) } },
          description: 'Transaction successfully committed',
        },
        '202': {
          content: { 'application/json': { schema: resolver(SpoeTransactionSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Commit transaction',
      tags: ['SpoeTransactions'],
    }),
    validator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        id: v.string(),
      }),
    ),
    validator(
      'query',
      v.object({
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/spoe/spoe_files/:parent_name/transactions/:id',
    describeRoute({
      description: 'Deletes a transaction.',
      operationId: 'deleteSpoeTransaction',
      responses: {
        '204': { description: 'Transaction deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a transaction',
      tags: ['SpoeTransactions'],
    }),
    validator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/stats',
    describeRoute({
      description: 'Returns a list of HAProxy stats endpoints.',
      operationId: 'getStatsEndpoints',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndpointsSchema) } },
          description: 'Success',
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return list of HAProxy stats endpoints',
      tags: ['Discovery'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/stats/native',
    describeRoute({
      description: 'Getting stats from the HAProxy.',
      operationId: 'getStats',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NativeStatsSchema) } },
          description: 'Success',
        },
        '500': DefaultErrorResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Gets stats',
      tags: ['Stats'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          type: v.picklist(['frontend', 'backend', 'server']),
          name: v.string(),
          parent: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/storage',
    describeRoute({
      description:
        'Returns a list of endpoints that use HAProxy storage for persistency, e.g. maps, ssl certificates...',
      operationId: 'getStorageEndpoints',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndpointsSchema) } },
          description: 'Success',
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return list of HAProxy storage endpoints',
      tags: ['Discovery'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/storage/general',
    describeRoute({
      description: 'Returns a list of all managed general use files',
      operationId: 'getAllStorageGeneralFiles',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GeneralFilesSchema) } },
          description: 'Successful operation',
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return a list of all managed general use files',
      tags: ['Storage'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/storage/general',
    describeRoute({
      description: 'Creates a managed storage general use file with contents.',
      operationId: 'createStorageGeneralFile',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(GeneralFileSchema) } },
          description: 'General use file created with its contents',
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Creates a managed storage general use file with contents',
      tags: ['Storage'],
    }),
    validator(
      'form',
      v.partial(
        v.object({ file_upload: v.pipe(v.file(), v.description('General use file content')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/storage/general/:name',
    describeRoute({
      description: 'Returns the contents of one managed general use file from disk',
      operationId: 'getOneStorageGeneralFile',
      responses: {
        '200': {
          content: { 'application/octet-stream': { schema: resolver(v.file()) } },
          description: 'Successful operation',
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return the contents of one managed general use file from disk',
      tags: ['Storage'],
    }),
    validator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/storage/general/:name',
    describeRoute({
      description: 'Replaces the contents of a managed general use file on disk',
      operationId: 'replaceStorageGeneralFile',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'General use file replaced' },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace contents of a managed general use file on disk',
      tags: ['Storage'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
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
    ),
    validator(
      'form',
      v.partial(
        v.object({ file_upload: v.pipe(v.file(), v.description('General use file content')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/storage/general/:name',
    describeRoute({
      description: 'Deletes a managed general use file from disk.',
      operationId: 'deleteStorageGeneralFile',
      responses: {
        '204': { description: 'General use file deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Deletes a managed general use file from disk',
      tags: ['Storage'],
    }),
    validator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/storage/maps',
    describeRoute({
      description: 'Returns a list of all managed map files',
      operationId: 'getAllStorageMapFiles',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MapsSchema) } },
          description: 'Successful operation',
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return a list of all managed map files',
      tags: ['Storage'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/storage/maps',
    describeRoute({
      description: 'Creates a managed storage map file with its entries.',
      operationId: 'createStorageMapFile',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(MapSchema) } },
          description: 'Map file created with its entries',
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Creates a managed storage map file with its entries',
      tags: ['Storage'],
    }),
    validator(
      'form',
      v.partial(
        v.object({ file_upload: v.pipe(v.file(), v.description('The map file contents')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/storage/maps/:name',
    describeRoute({
      description: 'Returns the contents of one managed map file from disk',
      operationId: 'getOneStorageMap',
      responses: {
        '200': {
          content: { 'application/octet-stream': { schema: resolver(v.file()) } },
          description: 'Successful operation',
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return the contents of one managed map file from disk',
      tags: ['Storage'],
    }),
    validator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/storage/maps/:name',
    describeRoute({
      description: 'Replaces the contents of a managed map file on disk',
      operationId: 'replaceStorageMapFile',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Map file replaced' },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace contents of a managed map file on disk',
      tags: ['Storage'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/storage/maps/:name',
    describeRoute({
      description: 'Deletes a managed map file from disk.',
      operationId: 'deleteStorageMap',
      responses: {
        '204': { description: 'Map file deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Deletes a managed map file from disk',
      tags: ['Storage'],
    }),
    validator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/storage/ssl_certificates',
    describeRoute({
      description: 'Returns all available SSL certificates on disk.',
      operationId: 'getAllStorageSSLCertificates',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SslCertificatesSchema) } },
          description: 'Successful operation',
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return all available SSL certificates on disk',
      tags: ['Storage'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/storage/ssl_certificates',
    describeRoute({
      description: 'Creates SSL certificate.',
      operationId: 'createStorageSSLCertificate',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SslCertificateSchema) } },
          description: 'SSL certificate created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(SslCertificateSchema) } },
          description: 'SSL certificate created requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Create SSL certificate',
      tags: ['Storage'],
    }),
    validator(
      'query',
      v.object({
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
    ),
    validator(
      'form',
      v.partial(
        v.object({ file_upload: v.pipe(v.file(), v.description('The SSL certificate to upload')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/storage/ssl_certificates/:name',
    describeRoute({
      description: 'Returns one SSL certificate from disk.',
      operationId: 'getOneStorageSSLCertificate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SslCertificateSchema) } },
          description: 'Successful operation',
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one SSL certificate from disk',
      tags: ['Storage'],
    }),
    validator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/storage/ssl_certificates/:name',
    describeRoute({
      description: 'Replaces SSL certificate on disk.',
      operationId: 'replaceStorageSSLCertificate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SslCertificateSchema) } },
          description: 'SSL certificate replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(SslCertificateSchema) } },
          description: 'SSL certificate replaced and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace SSL certificates on disk',
      tags: ['Storage'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/storage/ssl_certificates/:name',
    describeRoute({
      description: 'Deletes SSL certificate from disk.',
      operationId: 'deleteStorageSSLCertificate',
      responses: {
        '202': {
          description: 'SSL certificate deleted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'SSL certificate deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete SSL certificate from disk',
      tags: ['Storage'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/storage/ssl_crt_lists',
    describeRoute({
      description: 'Returns all available certificate lists on disk.',
      operationId: 'getAllStorageSSLCrtListFiles',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SslCrtListFilesSchema) } },
          description: 'Successful operation',
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return all available certificate lists on disk',
      tags: ['Storage'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/storage/ssl_crt_lists',
    describeRoute({
      description: 'Creates a certificate list.',
      operationId: 'createStorageSSLCrtListFile',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SslCrtListFileSchema) } },
          description: 'Certificate list created',
        },
        '202': {
          content: { 'application/json': { schema: resolver(SslCrtListFileSchema) } },
          description: 'Certificate list created requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Create a certificate list',
      tags: ['Storage'],
    }),
    validator(
      'query',
      v.object({
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          file_upload: v.pipe(v.file(), v.description('The certificate list to upload')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/storage/ssl_crt_lists/:name',
    describeRoute({
      description: 'Returns one certificate list from disk.',
      operationId: 'getOneStorageSSLCrtListFile',
      responses: {
        '200': {
          content: { 'application/octet-stream': { schema: resolver(v.file()) } },
          description: 'Successful operation',
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one certificate list from disk',
      tags: ['Storage'],
    }),
    validator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/storage/ssl_crt_lists/:name',
    describeRoute({
      description: 'Replaces a certificate list on disk.',
      operationId: 'replaceStorageSSLCrtListFile',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SslCrtListFileSchema) } },
          description: 'Certificate list replaced',
        },
        '202': {
          content: { 'application/json': { schema: resolver(SslCrtListFileSchema) } },
          description: 'Certificate list replaced and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Replace a certificate lists on disk',
      tags: ['Storage'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/storage/ssl_crt_lists/:name',
    describeRoute({
      description: 'Deletes a certificate list from disk.',
      operationId: 'deleteStorageSSLCrtListFile',
      responses: {
        '202': {
          description: 'Certificate list deleted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Certificate list deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a certificate list from disk',
      tags: ['Storage'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/storage/ssl_crt_lists/:name/entries',
    describeRoute({
      description: 'Returns all the entries in a certificate list.',
      operationId: 'getStorageSSLCrtListEntries',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SslCrtListEntriesSchema) } },
          description: 'Successful operation',
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Returns all the entries in a CrtList',
      tags: ['Storage'],
    }),
    validator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/storage/ssl_crt_lists/:name/entries',
    describeRoute({
      description: 'Creates a new entry in a certificate list.',
      operationId: 'createStorageSSLCrtListEntry',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SslCrtListEntrySchema) } },
          description: 'New entry added',
        },
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '409': AlreadyExistsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Creates a new entry in a CrtList',
      tags: ['Storage'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', SslCrtListEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/storage/ssl_crt_lists/:name/entries',
    describeRoute({
      description: 'Deletes an entry from a certificate list.',
      operationId: 'deleteStorageSSLCrtListEntry',
      responses: {
        '202': {
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '204': { description: 'Successful operation' },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Deletes an entry from CrtList file',
      tags: ['Storage'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/transactions',
    describeRoute({
      description:
        'Returns a list of HAProxy configuration transactions. Transactions can be filtered by their status.',
      operationId: 'getTransactions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransactionsSchema) } },
          description: 'Success',
        },
        default: DefaultErrorResponse,
      },
      summary: 'Return list of HAProxy configuration transactions.',
      tags: ['Transactions'],
    }),
    validator('query', v.partial(v.object({ status: v.picklist(['failed', 'in_progress']) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/transactions',
    describeRoute({
      description: "Starts a new transaction and returns it's id",
      operationId: 'startTransaction',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(TransactionSchema) } },
          description: 'Transaction started',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '429': TooManyRequestsResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Start a new transaction',
      tags: ['Transactions'],
    }),
    validator(
      'query',
      v.object({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/transactions/:id',
    describeRoute({
      description: 'Returns one HAProxy configuration transactions.',
      operationId: 'getTransaction',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransactionSchema) } },
          description: 'Successful operation',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Return one HAProxy configuration transactions',
      tags: ['Transactions'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/transactions/:id',
    describeRoute({
      description: 'Commit transaction, execute all operations in transaction and return msg',
      operationId: 'commitTransaction',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransactionSchema) } },
          description: 'Transaction successfully committed',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
          },
        },
        '202': {
          content: { 'application/json': { schema: resolver(TransactionSchema) } },
          description: 'Configuration change accepted and reload requested',
          headers: {
            'Configuration-Version': {
              description: 'Configuration file version',
              schema: { type: 'string' },
            },
            'Reload-ID': { description: 'ID of the requested reload', schema: { type: 'string' } },
          },
        },
        '400': BadRequestResponse,
        '404': NotFoundResponse,
        '406': NotAcceptableResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Commit transaction',
      tags: ['Transactions'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/transactions/:id',
    describeRoute({
      description: 'Deletes a transaction.',
      operationId: 'deleteTransaction',
      responses: {
        '204': { description: 'Transaction deleted' },
        '404': NotFoundResponse,
        default: DefaultErrorResponse,
      },
      summary: 'Delete a transaction',
      tags: ['Transactions'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
