import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  AclSchema,
  AclFileEntrySchema,
  AclFilesEntriesSchema,
  AclsSchema,
  AcmeProviderSchema,
  BackendSchema,
  BackendSwitchingRuleSchema,
  BackendSwitchingRulesSchema,
  BindSchema,
  CacheSchema,
  CaptureSchema,
  CapturesSchema,
  CrtLoadSchema,
  CrtStoreSchema,
  DefaultsSchema,
  DgramBindSchema,
  FcgiAppSchema,
  FilterSchema,
  FilterConfigSchema,
  FilterConfigsSchema,
  FilterRuleSchema,
  FilterRulesSchema,
  FilterSequenceSchema,
  FilterSequencesSchema,
  FiltersSchema,
  ForceBeSwitchSchema,
  FrontendSchema,
  GlobalSchema,
  GroupSchema,
  HealthCheckSchema,
  HttpAfterResponseRuleSchema,
  HttpAfterResponseRulesSchema,
  HttpCheckSchema,
  HttpChecksSchema,
  HttpErrorRuleSchema,
  HttpErrorRulesSchema,
  HttpErrorsSectionSchema,
  HttpHardeningSchema,
  HttpRequestRuleSchema,
  HttpRequestRulesSchema,
  HttpResponseRuleSchema,
  HttpResponseRulesSchema,
  LogForwardSchema,
  LogProfileSchema,
  LogTargetSchema,
  LogTargetsSchema,
  LoggersSectionSchema,
  MailerEntrySchema,
  MailersSectionSchema,
  MapEntriesSchema,
  MapEntrySchema,
  NameserverSchema,
  PeerEntrySchema,
  PeerSectionSchema,
  QuicInitialRuleSchema,
  QuicInitialRulesSchema,
  ResolverSchema,
  RingSchema,
  RuntimeAddServerSchema,
  RuntimeServerSchema,
  ServerSchema,
  ServerSwitchingRuleSchema,
  ServerSwitchingRulesSchema,
  ServerTemplateSchema,
  SiteSchema,
  SpoeAgentSchema,
  SpoeGroupSchema,
  SpoeMessageSchema,
  SpoeScopeSchema,
  SslCrtListEntrySchema,
  SslFrontUseSchema,
  StickRuleSchema,
  StickRulesSchema,
  StickTableEntrySchema,
  TableSchema,
  TcpCheckSchema,
  TcpChecksSchema,
  TcpRequestRuleSchema,
  TcpRequestRulesSchema,
  TcpResponseRuleSchema,
  TcpResponseRulesSchema,
  TraceEntrySchema,
  TracesSchema,
  UserSchema,
  UserlistSchema,
} from '../components'

export const servicesHandler = new Hono()
  .get('/services', (c) => { throw new Error('Not implemented') })
  .get('/services/haproxy', (c) => { throw new Error('Not implemented') })
  .get('/services/haproxy/configuration', (c) => { throw new Error('Not implemented') })
  .get(
    '/services/haproxy/configuration/acme',
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/acme',
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', AcmeProviderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/acme/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/acme/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', AcmeProviderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/acme/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    sValidator('json', BackendSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    sValidator('json', BackendSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ acl_name: v.string(), transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/acls',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', AclsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/acls/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/acls/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', AclSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/acls/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', AclSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/acls/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/filter_configs',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', FilterConfigsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/filter_configs/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/filter_configs/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', FilterConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/filter_configs/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', FilterConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/filter_configs/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/filter_rules',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', FilterRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/filter_rules/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/filter_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', FilterRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/filter_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', FilterRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/filter_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/filter_sequences',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', FilterSequencesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/filter_sequences/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/filter_sequences/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', FilterSequenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/filter_sequences/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', FilterSequenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/filter_sequences/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/filters',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', FiltersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/filters/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/filters/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', FilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/filters/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', FilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/filters/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_after_response_rules',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpAfterResponseRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/http_after_response_rules/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_after_response_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpAfterResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/http_after_response_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpAfterResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/http_after_response_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_checks',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpChecksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/http_checks/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_checks/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/http_checks/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/http_checks/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_error_rules',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpErrorRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/http_error_rules/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_error_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpErrorRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/http_error_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpErrorRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/http_error_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_request_rules',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpRequestRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/http_request_rules/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_request_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpRequestRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/http_request_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpRequestRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/http_request_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_response_rules',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpResponseRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/http_response_rules/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_response_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/http_response_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/http_response_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/log_targets',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', LogTargetsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/log_targets/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/log_targets/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/log_targets/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/log_targets/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/server_switching_rules',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', ServerSwitchingRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/server_switching_rules/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/server_switching_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', ServerSwitchingRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/server_switching_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', ServerSwitchingRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/server_switching_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/server_templates',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', ServerTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/server_templates/:prefix',
    sValidator(
      'param',
      v.object({
        prefix: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/server_templates/:prefix',
    sValidator(
      'param',
      v.object({
        prefix: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', ServerTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/server_templates/:prefix',
    sValidator(
      'param',
      v.object({
        prefix: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/servers',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', ServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/servers/:name',
    sValidator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/servers/:name',
    sValidator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', ServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/servers/:name',
    sValidator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/stick_rules',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', StickRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/stick_rules/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/stick_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', StickRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/stick_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', StickRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/stick_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/tcp_checks',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', TcpChecksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/tcp_checks/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/tcp_checks/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', TcpCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/tcp_checks/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', TcpCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/tcp_checks/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/tcp_request_rules',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', TcpRequestRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/tcp_request_rules/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/tcp_request_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', TcpRequestRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/tcp_request_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', TcpRequestRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/tcp_request_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/tcp_response_rules',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', TcpResponseRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/tcp_response_rules/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/tcp_response_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', TcpResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/tcp_response_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', TcpResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/tcp_response_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/caches',
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', CacheSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/caches/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/caches/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', CacheSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/caches/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    sValidator('json', CrtStoreSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/crt_stores/:crt_store/crt_loads',
    sValidator('param', v.object({ crt_store: v.string() })),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/crt_stores/:crt_store/crt_loads',
    sValidator('param', v.object({ crt_store: v.string() })),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', CrtLoadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/crt_stores/:crt_store/crt_loads/:certificate',
    sValidator('param', v.object({ crt_store: v.string(), certificate: v.string() })),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/crt_stores/:crt_store/crt_loads/:certificate',
    sValidator('param', v.object({ crt_store: v.string(), certificate: v.string() })),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', CrtLoadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/crt_stores/:crt_store/crt_loads/:certificate',
    sValidator('param', v.object({ crt_store: v.string(), certificate: v.string() })),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    sValidator('json', CrtStoreSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/crt_stores/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    sValidator('json', DefaultsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults',
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    sValidator('json', DefaultsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    sValidator('json', DefaultsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ acl_name: v.string(), transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/acls',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', AclsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/acls/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/acls/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', AclSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/acls/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', AclSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/acls/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/filter_configs',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', FilterConfigsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/filter_configs/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/filter_configs/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', FilterConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/filter_configs/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', FilterConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/filter_configs/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/filter_rules',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', FilterRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/filter_rules/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/filter_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', FilterRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/filter_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', FilterRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/filter_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/filter_sequences',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', FilterSequencesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/filter_sequences/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/filter_sequences/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', FilterSequenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/filter_sequences/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', FilterSequenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/filter_sequences/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_after_response_rules',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpAfterResponseRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/http_after_response_rules/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_after_response_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpAfterResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/http_after_response_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpAfterResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/http_after_response_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_checks',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpChecksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/http_checks/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_checks/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/http_checks/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/http_checks/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_error_rules',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpErrorRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/http_error_rules/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_error_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpErrorRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/http_error_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpErrorRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/http_error_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_request_rules',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpRequestRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/http_request_rules/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_request_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpRequestRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/http_request_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpRequestRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/http_request_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_response_rules',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpResponseRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/http_response_rules/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_response_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/http_response_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/http_response_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/log_targets',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', LogTargetsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/log_targets/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/log_targets/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/log_targets/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/log_targets/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/quic_initial_rules',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', QuicInitialRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/quic_initial_rules/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/quic_initial_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', QuicInitialRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/quic_initial_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', QuicInitialRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/quic_initial_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_checks',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', TcpChecksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_checks/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_checks/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', TcpCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_checks/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', TcpCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_checks/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_request_rules',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', TcpRequestRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_request_rules/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_request_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', TcpRequestRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_request_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', TcpRequestRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_request_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_response_rules',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', TcpResponseRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_response_rules/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_response_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', TcpResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_response_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', TcpResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_response_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    sValidator('json', FcgiAppSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/fcgi_apps/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    sValidator('json', FcgiAppSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/fcgi_apps/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ acl_name: v.string(), transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/fcgi_apps/:parent_name/acls',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', AclsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/fcgi_apps/:parent_name/acls/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/fcgi_apps/:parent_name/acls/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', AclSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/fcgi_apps/:parent_name/acls/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', AclSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/fcgi_apps/:parent_name/acls/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    sValidator('json', FrontendSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    sValidator('json', FrontendSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ acl_name: v.string(), transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/acls',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', AclsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/acls/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/acls/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', AclSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/acls/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', AclSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/acls/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/backend_switching_rules',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', BackendSwitchingRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/backend_switching_rules/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/backend_switching_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', BackendSwitchingRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/backend_switching_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', BackendSwitchingRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/backend_switching_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/binds',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', BindSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/binds/:name',
    sValidator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/binds/:name',
    sValidator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', BindSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/binds/:name',
    sValidator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/captures',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', CapturesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/captures/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/captures/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', CaptureSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/captures/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', CaptureSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/captures/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/filter_configs',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', FilterConfigsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/filter_configs/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/filter_configs/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', FilterConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/filter_configs/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', FilterConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/filter_configs/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/filter_rules',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', FilterRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/filter_rules/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/filter_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', FilterRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/filter_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', FilterRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/filter_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/filter_sequences',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', FilterSequencesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/filter_sequences/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/filter_sequences/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', FilterSequenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/filter_sequences/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', FilterSequenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/filter_sequences/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/filters',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', FiltersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/filters/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/filters/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', FilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/filters/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', FilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/filters/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/force_be_switches',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', ForceBeSwitchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/force_be_switches/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/force_be_switches/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', ForceBeSwitchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/force_be_switches/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/http_after_response_rules',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpAfterResponseRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/http_after_response_rules/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/http_after_response_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpAfterResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/http_after_response_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpAfterResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/http_after_response_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/http_error_rules',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpErrorRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/http_error_rules/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/http_error_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpErrorRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/http_error_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpErrorRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/http_error_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/http_request_rules',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpRequestRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/http_request_rules/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/http_request_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpRequestRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/http_request_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpRequestRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/http_request_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/http_response_rules',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpResponseRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/http_response_rules/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/http_response_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/http_response_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/http_response_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/log_targets',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', LogTargetsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/log_targets/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/log_targets/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/log_targets/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/log_targets/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/quic_initial_rules',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', QuicInitialRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/quic_initial_rules/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/quic_initial_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', QuicInitialRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/quic_initial_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', QuicInitialRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/quic_initial_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/ssl_front_uses',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', SslFrontUseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/ssl_front_uses/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/ssl_front_uses/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', SslFrontUseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/ssl_front_uses/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/tcp_request_rules',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', TcpRequestRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/tcp_request_rules/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/tcp_request_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', TcpRequestRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/tcp_request_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', TcpRequestRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/tcp_request_rules/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    sValidator('json', GlobalSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/global/log_targets',
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/global/log_targets',
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', LogTargetsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/global/log_targets/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/global/log_targets/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/global/log_targets/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/global/log_targets/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator('query', v.object({ userlist: v.string(), transaction_id: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/groups',
    sValidator(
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
    sValidator('json', GroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/groups/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator('query', v.object({ userlist: v.string(), transaction_id: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/groups/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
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
    sValidator('json', GroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/groups/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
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
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    sValidator('json', HealthCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/healthchecks/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    sValidator('json', HealthCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/healthchecks/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/healthchecks/:parent_name/http_checks',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpChecksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/healthchecks/:parent_name/http_checks/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/healthchecks/:parent_name/http_checks/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/healthchecks/:parent_name/http_checks/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/healthchecks/:parent_name/http_checks/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/healthchecks/:parent_name/tcp_checks',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', TcpChecksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/healthchecks/:parent_name/tcp_checks/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/healthchecks/:parent_name/tcp_checks/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', TcpCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/healthchecks/:parent_name/tcp_checks/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', TcpCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/healthchecks/:parent_name/tcp_checks/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/http_errors_sections',
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpErrorsSectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/http_errors_sections/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/http_errors_sections/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpErrorsSectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/http_errors_sections/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/http_hardenings',
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpHardeningSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/http_hardenings/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/http_hardenings/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', HttpHardeningSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/http_hardenings/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    sValidator('json', LogForwardSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/log_forwards/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    sValidator('json', LogForwardSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/log_forwards/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/log_forwards/:parent_name/binds',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', BindSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/log_forwards/:parent_name/binds/:name',
    sValidator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/log_forwards/:parent_name/binds/:name',
    sValidator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', BindSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/log_forwards/:parent_name/binds/:name',
    sValidator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/log_forwards/:parent_name/dgram_binds',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', DgramBindSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/log_forwards/:parent_name/dgram_binds/:name',
    sValidator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/log_forwards/:parent_name/dgram_binds/:name',
    sValidator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', DgramBindSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/log_forwards/:parent_name/dgram_binds/:name',
    sValidator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/log_forwards/:parent_name/log_targets',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', LogTargetsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/log_forwards/:parent_name/log_targets/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/log_forwards/:parent_name/log_targets/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/log_forwards/:parent_name/log_targets/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/log_forwards/:parent_name/log_targets/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/log_profiles',
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', LogProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/log_profiles/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/log_profiles/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', LogProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/log_profiles/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    sValidator('json', LoggersSectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/loggers_sections/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    sValidator('json', LoggersSectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/loggers_sections/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/loggers_sections/:parent_name/log_targets',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', LogTargetsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/loggers_sections/:parent_name/log_targets/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/loggers_sections/:parent_name/log_targets/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/loggers_sections/:parent_name/log_targets/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/loggers_sections/:parent_name/log_targets/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'query',
      v.object({ mailers_section: v.string(), transaction_id: v.optional(v.string()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/mailer_entries',
    sValidator(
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
    sValidator('json', MailerEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/mailer_entries/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({ mailers_section: v.string(), transaction_id: v.optional(v.string()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/mailer_entries/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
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
    sValidator('json', MailerEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/mailer_entries/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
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
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    sValidator('json', MailersSectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/mailers_section/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    sValidator('json', MailersSectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/mailers_section/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator('query', v.object({ resolver: v.string(), transaction_id: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/nameservers',
    sValidator(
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
    sValidator('json', NameserverSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/nameservers/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator('query', v.object({ resolver: v.string(), transaction_id: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/nameservers/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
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
    sValidator('json', NameserverSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/nameservers/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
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
    sValidator(
      'query',
      v.object({ peer_section: v.string(), transaction_id: v.optional(v.string()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/peer_entries',
    sValidator(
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
    sValidator('json', PeerEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/peer_entries/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({ peer_section: v.string(), transaction_id: v.optional(v.string()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/peer_entries/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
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
    sValidator('json', PeerEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/peer_entries/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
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
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    sValidator('json', PeerSectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/peer_section/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/peers/:parent_name/binds',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', BindSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/peers/:parent_name/binds/:name',
    sValidator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/peers/:parent_name/binds/:name',
    sValidator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', BindSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/peers/:parent_name/binds/:name',
    sValidator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/peers/:parent_name/log_targets',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', LogTargetsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/peers/:parent_name/log_targets/:index',
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/peers/:parent_name/log_targets/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/peers/:parent_name/log_targets/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/peers/:parent_name/log_targets/:index',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/peers/:parent_name/servers',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', ServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/peers/:parent_name/servers/:name',
    sValidator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/peers/:parent_name/servers/:name',
    sValidator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', ServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/peers/:parent_name/servers/:name',
    sValidator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/peers/:parent_name/tables',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', TableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/peers/:parent_name/tables/:name',
    sValidator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/peers/:parent_name/tables/:name',
    sValidator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', TableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/peers/:parent_name/tables/:name',
    sValidator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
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
    sValidator(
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
    sValidator('header', v.partial(v.object({ 'x-runtime-actions': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/resolvers',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    sValidator('json', ResolverSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/resolvers/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    sValidator('json', ResolverSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/resolvers/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    sValidator('json', RingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/rings/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    sValidator('json', RingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/rings/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/rings/:parent_name/servers',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', ServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/rings/:parent_name/servers/:name',
    sValidator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/rings/:parent_name/servers/:name',
    sValidator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', ServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/rings/:parent_name/servers/:name',
    sValidator(
      'param',
      v.object({
        name: v.string(),
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    sValidator('json', TracesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/traces',
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', TracesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/traces',
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', TraceEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/traces/entries',
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', TraceEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/userlists',
    sValidator(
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
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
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
    sValidator('json', UserlistSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/userlists/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
    sValidator('query', v.object({ userlist: v.string(), transaction_id: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/users',
    sValidator(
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
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/users/:username',
    sValidator('param', v.object({ username: v.string() })),
    sValidator('query', v.object({ userlist: v.string(), transaction_id: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/users/:username',
    sValidator('param', v.object({ username: v.string() })),
    sValidator(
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
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/users/:username',
    sValidator('param', v.object({ username: v.string() })),
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/reloads', (c) => { throw new Error('Not implemented') })
  .get(
    '/services/haproxy/reloads/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}-\d+$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/runtime', (c) => { throw new Error('Not implemented') })
  .get('/services/haproxy/runtime/acls', (c) => { throw new Error('Not implemented') })
  .get(
    '/services/haproxy/runtime/acls/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/acls/:parent_name/entries',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/runtime/acls/:parent_name/entries',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('json', AclFilesEntriesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/runtime/acls/:parent_name/entries',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('json', AclFileEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/acls/:parent_name/entries/:id',
    sValidator(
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
    sValidator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        id: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/runtime/acme', (c) => { throw new Error('Not implemented') })
  .put(
    '/services/haproxy/runtime/acme',
    sValidator(
      'query',
      v.object({ certificate: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/backends/:parent_name/servers',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/runtime/backends/:parent_name/servers',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('json', RuntimeAddServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/backends/:parent_name/servers/:name',
    sValidator(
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
    sValidator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    sValidator('json', RuntimeServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/runtime/backends/:parent_name/servers/:name',
    sValidator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/runtime/info', (c) => { throw new Error('Not implemented') })
  .get(
    '/services/haproxy/runtime/maps',
    sValidator(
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
    sValidator('param', v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/runtime/maps/:name',
    sValidator('param', v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
    sValidator(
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
    sValidator('json', MapEntriesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/runtime/maps/:name',
    sValidator('param', v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
    sValidator(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/runtime/maps/:parent_name/entries',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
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
    sValidator('json', MapEntriesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/runtime/maps/:parent_name/entries',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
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
    sValidator('json', MapEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/maps/:parent_name/entries/:id',
    sValidator(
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
    sValidator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        id: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    sValidator(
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
    sValidator('json', v.object({ value: v.pipe(v.string(), v.description('Map value')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/runtime/maps/:parent_name/entries/:id',
    sValidator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        id: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
      }),
    ),
    sValidator(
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
  .get('/services/haproxy/runtime/ssl_ca_files', (c) => { throw new Error('Not implemented') })
  .post(
    '/services/haproxy/runtime/ssl_ca_files',
    sValidator(
      'form',
      v.object({ file_upload: v.pipe(v.file(), v.description('CA certificate file')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/ssl_ca_files/:name',
    sValidator('param', v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/runtime/ssl_ca_files/:name',
    sValidator('param', v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
    sValidator('form', v.object({ file_upload: v.file() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/runtime/ssl_ca_files/:name',
    sValidator('param', v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/runtime/ssl_ca_files/:name/entries',
    sValidator('param', v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
    sValidator(
      'form',
      v.object({ file_upload: v.pipe(v.file(), v.description('Payload of the cert entry')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/ssl_ca_files/:name/entries/:index',
    sValidator(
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
  .get('/services/haproxy/runtime/ssl_certs', (c) => { throw new Error('Not implemented') })
  .post(
    '/services/haproxy/runtime/ssl_certs',
    sValidator(
      'form',
      v.object({ file_upload: v.pipe(v.file(), v.description('Certificate file')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/ssl_certs/:name',
    sValidator('param', v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/runtime/ssl_certs/:name',
    sValidator('param', v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
    sValidator('form', v.object({ file_upload: v.file() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/runtime/ssl_certs/:name',
    sValidator('param', v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/runtime/ssl_crl_files', (c) => { throw new Error('Not implemented') })
  .post(
    '/services/haproxy/runtime/ssl_crl_files',
    sValidator('form', v.object({ file_upload: v.pipe(v.file(), v.description('CRL file')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/ssl_crl_files/:name',
    sValidator('param', v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
    sValidator(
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
    sValidator('param', v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
    sValidator(
      'form',
      v.object({ file_upload: v.pipe(v.file(), v.description('CRL file contents')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/runtime/ssl_crl_files/:name',
    sValidator('param', v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/runtime/ssl_crt_lists', (c) => { throw new Error('Not implemented') })
  .get(
    '/services/haproxy/runtime/ssl_crt_lists/entries',
    sValidator('query', v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/runtime/ssl_crt_lists/entries',
    sValidator('query', v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
    sValidator('json', SslCrtListEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/runtime/ssl_crt_lists/entries',
    sValidator(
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
  .get('/services/haproxy/runtime/stick_tables', (c) => { throw new Error('Not implemented') })
  .get(
    '/services/haproxy/runtime/stick_tables/:name',
    sValidator('param', v.object({ name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/stick_tables/:parent_name/entries',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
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
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/sites',
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', SiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/sites/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/sites/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', SiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/sites/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        transaction_id: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        force_reload: v.optional(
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
  .get('/services/haproxy/spoe', (c) => { throw new Error('Not implemented') })
  .get(
    '/services/haproxy/spoe/:parent_name/version',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/spoe/spoe_files', (c) => { throw new Error('Not implemented') })
  .post(
    '/services/haproxy/spoe/spoe_files',
    sValidator(
      'form',
      v.partial(
        v.object({ file_upload: v.pipe(v.file(), v.description('The spoe file to upload')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:name',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/spoe/spoe_files/:name',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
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
    sValidator('json', SpoeScopeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:name',
    sValidator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        name: v.string(),
      }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:name',
    sValidator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        name: v.string(),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
      }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/agents',
    sValidator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
      }),
    ),
    sValidator(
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
    sValidator('json', SpoeAgentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/agents/:name',
    sValidator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        name: v.string(),
      }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/agents/:name',
    sValidator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        name: v.string(),
      }),
    ),
    sValidator(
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
    sValidator('json', SpoeAgentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/agents/:name',
    sValidator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        name: v.string(),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
      }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/groups',
    sValidator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
      }),
    ),
    sValidator(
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
    sValidator('json', SpoeGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/groups/:name',
    sValidator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        name: v.string(),
      }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/groups/:name',
    sValidator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        name: v.string(),
      }),
    ),
    sValidator(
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
    sValidator('json', SpoeGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/groups/:name',
    sValidator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        name: v.string(),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
      }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/messages',
    sValidator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
      }),
    ),
    sValidator(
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
    sValidator('json', SpoeMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/messages/:name',
    sValidator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        name: v.string(),
      }),
    ),
    sValidator('query', v.partial(v.object({ transaction_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/messages/:name',
    sValidator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        name: v.string(),
      }),
    ),
    sValidator(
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
    sValidator('json', SpoeMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/messages/:name',
    sValidator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        scope_name: v.string(),
        name: v.string(),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator('query', v.partial(v.object({ status: v.picklist(['failed', 'in_progress']) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/spoe/spoe_files/:parent_name/transactions',
    sValidator(
      'param',
      v.object({ parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)) }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        id: v.string(),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      v.object({
        parent_name: v.pipe(v.string(), v.regex(/^[^\r\n<>*;$#&{}"]+$/)),
        id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/stats', (c) => { throw new Error('Not implemented') })
  .get(
    '/services/haproxy/stats/native',
    sValidator(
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
  .get('/services/haproxy/storage', (c) => { throw new Error('Not implemented') })
  .get('/services/haproxy/storage/general', (c) => { throw new Error('Not implemented') })
  .post(
    '/services/haproxy/storage/general',
    sValidator(
      'form',
      v.partial(
        v.object({ file_upload: v.pipe(v.file(), v.description('General use file content')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/storage/general/:name',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/storage/general/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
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
    sValidator(
      'form',
      v.partial(
        v.object({ file_upload: v.pipe(v.file(), v.description('General use file content')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/storage/general/:name',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/storage/maps', (c) => { throw new Error('Not implemented') })
  .post(
    '/services/haproxy/storage/maps',
    sValidator(
      'form',
      v.partial(
        v.object({ file_upload: v.pipe(v.file(), v.description('The map file contents')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/storage/maps/:name',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/storage/maps/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/storage/ssl_certificates', (c) => { throw new Error('Not implemented') })
  .post(
    '/services/haproxy/storage/ssl_certificates',
    sValidator(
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
    sValidator(
      'form',
      v.partial(
        v.object({ file_upload: v.pipe(v.file(), v.description('The SSL certificate to upload')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/storage/ssl_certificates/:name',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/storage/ssl_certificates/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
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
  .get('/services/haproxy/storage/ssl_crt_lists', (c) => { throw new Error('Not implemented') })
  .post(
    '/services/haproxy/storage/ssl_crt_lists',
    sValidator(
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
    sValidator(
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
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/storage/ssl_crt_lists/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/storage/ssl_crt_lists/:name/entries',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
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
    sValidator('json', SslCrtListEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/storage/ssl_crt_lists/:name/entries',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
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
    sValidator('query', v.partial(v.object({ status: v.picklist(['failed', 'in_progress']) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/transactions',
    sValidator(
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
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/transactions/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
