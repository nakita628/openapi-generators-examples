import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/acme',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', AcmeProviderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/acme/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/acme/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', AcmeProviderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/acme/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', BackendSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', BackendSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/acls',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        acl_name: z.string().exactOptional(),
        transaction_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/acls',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', AclsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/acls/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/acls/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', AclSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/acls/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', AclSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/acls/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/filter_configs',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/filter_configs',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', FilterConfigsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/filter_configs/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/filter_configs/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', FilterConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/filter_configs/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', FilterConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/filter_configs/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/filter_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/filter_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', FilterRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/filter_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/filter_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', FilterRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/filter_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', FilterRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/filter_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/filter_sequences',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/filter_sequences',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', FilterSequencesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/filter_sequences/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/filter_sequences/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', FilterSequenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/filter_sequences/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', FilterSequenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/filter_sequences/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/filters',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/filters',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', FiltersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/filters/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/filters/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', FilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/filters/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', FilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/filters/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/http_after_response_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_after_response_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpAfterResponseRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/http_after_response_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_after_response_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpAfterResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/http_after_response_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpAfterResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/http_after_response_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/http_checks',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_checks',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpChecksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/http_checks/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_checks/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/http_checks/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/http_checks/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/http_error_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_error_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpErrorRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/http_error_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_error_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpErrorRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/http_error_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpErrorRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/http_error_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/http_request_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_request_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpRequestRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/http_request_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_request_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpRequestRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/http_request_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpRequestRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/http_request_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/http_response_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_response_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpResponseRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/http_response_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_response_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/http_response_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/http_response_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/log_targets',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/log_targets',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', LogTargetsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/log_targets/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/log_targets/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/log_targets/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/log_targets/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/server_switching_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/server_switching_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', ServerSwitchingRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/server_switching_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/server_switching_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', ServerSwitchingRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/server_switching_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', ServerSwitchingRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/server_switching_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/server_templates',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/server_templates',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', ServerTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/server_templates/:prefix',
    sValidator(
      'param',
      z.object({ prefix: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/server_templates/:prefix',
    sValidator(
      'param',
      z.object({ prefix: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', ServerTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/server_templates/:prefix',
    sValidator(
      'param',
      z.object({ prefix: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/servers',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/servers',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', ServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/servers/:name',
    sValidator(
      'param',
      z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/servers/:name',
    sValidator(
      'param',
      z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', ServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/servers/:name',
    sValidator(
      'param',
      z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/stick_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/stick_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', StickRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/stick_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/stick_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', StickRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/stick_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', StickRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/stick_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/tcp_checks',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/tcp_checks',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', TcpChecksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/tcp_checks/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/tcp_checks/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', TcpCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/tcp_checks/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', TcpCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/tcp_checks/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/tcp_request_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/tcp_request_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', TcpRequestRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/tcp_request_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/tcp_request_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', TcpRequestRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/tcp_request_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', TcpRequestRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/tcp_request_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/tcp_response_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/tcp_response_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', TcpResponseRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/tcp_response_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/tcp_response_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', TcpResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/tcp_response_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', TcpResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:parent_name/tcp_response_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/caches',
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/caches',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', CacheSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/caches/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/caches/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', CacheSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/caches/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/crt_stores',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/crt_stores',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', CrtStoreSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/crt_stores/:crt_store/crt_loads',
    sValidator('param', z.object({ crt_store: z.string() })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/crt_stores/:crt_store/crt_loads',
    sValidator('param', z.object({ crt_store: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', CrtLoadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/crt_stores/:crt_store/crt_loads/:certificate',
    sValidator('param', z.object({ crt_store: z.string(), certificate: z.string() })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/crt_stores/:crt_store/crt_loads/:certificate',
    sValidator('param', z.object({ crt_store: z.string(), certificate: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', CrtLoadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/crt_stores/:crt_store/crt_loads/:certificate',
    sValidator('param', z.object({ crt_store: z.string(), certificate: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/crt_stores/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/crt_stores/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', CrtStoreSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/crt_stores/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', DefaultsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', DefaultsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', DefaultsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/acls',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        acl_name: z.string().exactOptional(),
        transaction_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/acls',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', AclsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/acls/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/acls/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', AclSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/acls/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', AclSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/acls/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/filter_configs',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/filter_configs',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', FilterConfigsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/filter_configs/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/filter_configs/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', FilterConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/filter_configs/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', FilterConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/filter_configs/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/filter_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/filter_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', FilterRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/filter_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/filter_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', FilterRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/filter_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', FilterRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/filter_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/filter_sequences',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/filter_sequences',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', FilterSequencesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/filter_sequences/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/filter_sequences/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', FilterSequenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/filter_sequences/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', FilterSequenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/filter_sequences/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/http_after_response_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_after_response_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpAfterResponseRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/http_after_response_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_after_response_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpAfterResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/http_after_response_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpAfterResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/http_after_response_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/http_checks',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_checks',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpChecksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/http_checks/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_checks/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/http_checks/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/http_checks/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/http_error_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_error_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpErrorRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/http_error_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_error_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpErrorRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/http_error_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpErrorRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/http_error_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/http_request_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_request_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpRequestRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/http_request_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_request_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpRequestRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/http_request_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpRequestRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/http_request_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/http_response_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_response_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpResponseRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/http_response_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_response_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/http_response_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/http_response_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/log_targets',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/log_targets',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', LogTargetsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/log_targets/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/log_targets/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/log_targets/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/log_targets/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/quic_initial_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/quic_initial_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', QuicInitialRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/quic_initial_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/quic_initial_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', QuicInitialRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/quic_initial_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', QuicInitialRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/quic_initial_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_checks',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_checks',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', TcpChecksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_checks/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_checks/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', TcpCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_checks/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', TcpCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_checks/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_request_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_request_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', TcpRequestRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_request_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_request_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', TcpRequestRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_request_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', TcpRequestRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_request_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_response_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_response_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', TcpResponseRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_response_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_response_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', TcpResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_response_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', TcpResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_response_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/fcgi_apps',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/fcgi_apps',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', FcgiAppSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/fcgi_apps/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/fcgi_apps/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', FcgiAppSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/fcgi_apps/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/fcgi_apps/:parent_name/acls',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        acl_name: z.string().exactOptional(),
        transaction_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/fcgi_apps/:parent_name/acls',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', AclsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/fcgi_apps/:parent_name/acls/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/fcgi_apps/:parent_name/acls/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', AclSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/fcgi_apps/:parent_name/acls/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', AclSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/fcgi_apps/:parent_name/acls/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', FrontendSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', FrontendSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/acls',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        acl_name: z.string().exactOptional(),
        transaction_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/acls',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', AclsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/acls/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/acls/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', AclSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/acls/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', AclSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/acls/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/backend_switching_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/backend_switching_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', BackendSwitchingRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/backend_switching_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/backend_switching_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', BackendSwitchingRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/backend_switching_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', BackendSwitchingRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/backend_switching_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/binds',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/binds',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', BindSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/binds/:name',
    sValidator(
      'param',
      z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/binds/:name',
    sValidator(
      'param',
      z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', BindSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/binds/:name',
    sValidator(
      'param',
      z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/captures',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/captures',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', CapturesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/captures/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/captures/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', CaptureSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/captures/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', CaptureSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/captures/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/filter_configs',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/filter_configs',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', FilterConfigsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/filter_configs/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/filter_configs/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', FilterConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/filter_configs/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', FilterConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/filter_configs/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/filter_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/filter_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', FilterRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/filter_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/filter_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', FilterRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/filter_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', FilterRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/filter_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/filter_sequences',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/filter_sequences',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', FilterSequencesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/filter_sequences/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/filter_sequences/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', FilterSequenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/filter_sequences/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', FilterSequenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/filter_sequences/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/filters',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/filters',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', FiltersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/filters/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/filters/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', FilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/filters/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', FilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/filters/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/force_be_switches',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/force_be_switches',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', ForceBeSwitchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/force_be_switches/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/force_be_switches/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', ForceBeSwitchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/force_be_switches/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/http_after_response_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/http_after_response_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpAfterResponseRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/http_after_response_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/http_after_response_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpAfterResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/http_after_response_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpAfterResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/http_after_response_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/http_error_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/http_error_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpErrorRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/http_error_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/http_error_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpErrorRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/http_error_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpErrorRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/http_error_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/http_request_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/http_request_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpRequestRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/http_request_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/http_request_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpRequestRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/http_request_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpRequestRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/http_request_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/http_response_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/http_response_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpResponseRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/http_response_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/http_response_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/http_response_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpResponseRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/http_response_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/log_targets',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/log_targets',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', LogTargetsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/log_targets/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/log_targets/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/log_targets/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/log_targets/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/quic_initial_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/quic_initial_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', QuicInitialRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/quic_initial_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/quic_initial_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', QuicInitialRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/quic_initial_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', QuicInitialRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/quic_initial_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/ssl_front_uses',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/ssl_front_uses',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', SslFrontUseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/ssl_front_uses/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/ssl_front_uses/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', SslFrontUseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/ssl_front_uses/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/tcp_request_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/tcp_request_rules',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', TcpRequestRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/tcp_request_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/tcp_request_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', TcpRequestRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/tcp_request_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', TcpRequestRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:parent_name/tcp_request_rules/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/global',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/global',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', GlobalSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/global/log_targets',
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/global/log_targets',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', LogTargetsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/global/log_targets/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/global/log_targets/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/global/log_targets/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/global/log_targets/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/groups',
    sValidator(
      'query',
      z.object({ userlist: z.string(), transaction_id: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/groups',
    sValidator(
      'query',
      z.object({
        userlist: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', GroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/groups/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({ userlist: z.string(), transaction_id: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/groups/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        userlist: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', GroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/groups/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        userlist: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/healthchecks',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/healthchecks',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HealthCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/healthchecks/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/healthchecks/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HealthCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/healthchecks/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/healthchecks/:parent_name/http_checks',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/healthchecks/:parent_name/http_checks',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpChecksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/healthchecks/:parent_name/http_checks/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/healthchecks/:parent_name/http_checks/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/healthchecks/:parent_name/http_checks/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/healthchecks/:parent_name/http_checks/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/healthchecks/:parent_name/tcp_checks',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/healthchecks/:parent_name/tcp_checks',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', TcpChecksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/healthchecks/:parent_name/tcp_checks/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/healthchecks/:parent_name/tcp_checks/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', TcpCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/healthchecks/:parent_name/tcp_checks/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', TcpCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/healthchecks/:parent_name/tcp_checks/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/http_errors_sections',
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/http_errors_sections',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpErrorsSectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/http_errors_sections/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/http_errors_sections/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpErrorsSectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/http_errors_sections/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/http_hardenings',
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/http_hardenings',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpHardeningSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/http_hardenings/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/http_hardenings/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', HttpHardeningSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/http_hardenings/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/log_forwards',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/log_forwards',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', LogForwardSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/log_forwards/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/log_forwards/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', LogForwardSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/log_forwards/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/log_forwards/:parent_name/binds',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/log_forwards/:parent_name/binds',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', BindSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/log_forwards/:parent_name/binds/:name',
    sValidator(
      'param',
      z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/log_forwards/:parent_name/binds/:name',
    sValidator(
      'param',
      z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', BindSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/log_forwards/:parent_name/binds/:name',
    sValidator(
      'param',
      z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/log_forwards/:parent_name/dgram_binds',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/log_forwards/:parent_name/dgram_binds',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', DgramBindSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/log_forwards/:parent_name/dgram_binds/:name',
    sValidator(
      'param',
      z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/log_forwards/:parent_name/dgram_binds/:name',
    sValidator(
      'param',
      z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', DgramBindSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/log_forwards/:parent_name/dgram_binds/:name',
    sValidator(
      'param',
      z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/log_forwards/:parent_name/log_targets',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/log_forwards/:parent_name/log_targets',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', LogTargetsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/log_forwards/:parent_name/log_targets/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/log_forwards/:parent_name/log_targets/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/log_forwards/:parent_name/log_targets/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/log_forwards/:parent_name/log_targets/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/log_profiles',
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/log_profiles',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', LogProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/log_profiles/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/log_profiles/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', LogProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/log_profiles/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/loggers_sections',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/loggers_sections',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', LoggersSectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/loggers_sections/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/loggers_sections/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', LoggersSectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/loggers_sections/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/loggers_sections/:parent_name/log_targets',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/loggers_sections/:parent_name/log_targets',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', LogTargetsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/loggers_sections/:parent_name/log_targets/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/loggers_sections/:parent_name/log_targets/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/loggers_sections/:parent_name/log_targets/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/loggers_sections/:parent_name/log_targets/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/mailer_entries',
    sValidator(
      'query',
      z.object({ mailers_section: z.string(), transaction_id: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/mailer_entries',
    sValidator(
      'query',
      z.object({
        mailers_section: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', MailerEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/mailer_entries/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({ mailers_section: z.string(), transaction_id: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/mailer_entries/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        mailers_section: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', MailerEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/mailer_entries/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        mailers_section: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/mailers_section',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/mailers_section',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', MailersSectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/mailers_section/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/mailers_section/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', MailersSectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/mailers_section/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/nameservers',
    sValidator(
      'query',
      z.object({ resolver: z.string(), transaction_id: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/nameservers',
    sValidator(
      'query',
      z.object({
        resolver: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', NameserverSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/nameservers/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({ resolver: z.string(), transaction_id: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/nameservers/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        resolver: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', NameserverSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/nameservers/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        resolver: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/peer_entries',
    sValidator(
      'query',
      z.object({ peer_section: z.string(), transaction_id: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/peer_entries',
    sValidator(
      'query',
      z.object({
        peer_section: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', PeerEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/peer_entries/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({ peer_section: z.string(), transaction_id: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/peer_entries/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        peer_section: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', PeerEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/peer_entries/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        peer_section: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/peer_section',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/peer_section',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', PeerSectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/peer_section/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/peer_section/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/peers/:parent_name/binds',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/peers/:parent_name/binds',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', BindSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/peers/:parent_name/binds/:name',
    sValidator(
      'param',
      z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/peers/:parent_name/binds/:name',
    sValidator(
      'param',
      z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', BindSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/peers/:parent_name/binds/:name',
    sValidator(
      'param',
      z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/peers/:parent_name/log_targets',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/peers/:parent_name/log_targets',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', LogTargetsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/peers/:parent_name/log_targets/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/peers/:parent_name/log_targets/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/peers/:parent_name/log_targets/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', LogTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/peers/:parent_name/log_targets/:index',
    sValidator(
      'param',
      z.object({
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/peers/:parent_name/servers',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/peers/:parent_name/servers',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', ServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/peers/:parent_name/servers/:name',
    sValidator(
      'param',
      z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/peers/:parent_name/servers/:name',
    sValidator(
      'param',
      z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', ServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/peers/:parent_name/servers/:name',
    sValidator(
      'param',
      z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/peers/:parent_name/tables',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/peers/:parent_name/tables',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', TableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/peers/:parent_name/tables/:name',
    sValidator(
      'param',
      z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/peers/:parent_name/tables/:name',
    sValidator(
      'param',
      z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', TableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/peers/:parent_name/tables/:name',
    sValidator(
      'param',
      z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/raw',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/raw',
    sValidator(
      'query',
      z.object({
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        skip_version: z.stringbool().default(false).exactOptional(),
        skip_reload: z.stringbool().default(false).exactOptional(),
        only_validate: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-runtime-actions': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/resolvers',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/resolvers',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', ResolverSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/resolvers/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/resolvers/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', ResolverSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/resolvers/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/rings',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/rings',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', RingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/rings/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/rings/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', RingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/rings/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/rings/:parent_name/servers',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/rings/:parent_name/servers',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', ServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/rings/:parent_name/servers/:name',
    sValidator(
      'param',
      z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/rings/:parent_name/servers/:name',
    sValidator(
      'param',
      z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', ServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/rings/:parent_name/servers/:name',
    sValidator(
      'param',
      z.object({ name: z.string(), parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/traces',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/traces',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', TracesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/traces',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', TracesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/traces',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/traces/entries',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', TraceEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/traces/entries',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', TraceEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/userlists',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/userlists',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', UserlistSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/userlists/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        full_section: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/userlists/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/users',
    sValidator(
      'query',
      z.object({ userlist: z.string(), transaction_id: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/users',
    sValidator(
      'query',
      z.object({
        userlist: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/users/:username',
    sValidator('param', z.object({ username: z.string() })),
    sValidator(
      'query',
      z.object({ userlist: z.string(), transaction_id: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/users/:username',
    sValidator('param', z.object({ username: z.string() })),
    sValidator(
      'query',
      z.object({
        userlist: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/users/:username',
    sValidator('param', z.object({ username: z.string() })),
    sValidator(
      'query',
      z.object({
        userlist: z.string(),
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/version',
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/reloads', (c) => { throw new Error('Not implemented') })
  .get(
    '/services/haproxy/reloads/:id',
    sValidator('param', z.object({ id: z.string().regex(/^\d{4}-\d{2}-\d{2}-\d+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/runtime', (c) => { throw new Error('Not implemented') })
  .get('/services/haproxy/runtime/acls', (c) => { throw new Error('Not implemented') })
  .get(
    '/services/haproxy/runtime/acls/:id',
    sValidator('param', z.object({ id: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/acls/:parent_name/entries',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/runtime/acls/:parent_name/entries',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('json', AclFilesEntriesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/runtime/acls/:parent_name/entries',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('json', AclFileEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/acls/:parent_name/entries/:id',
    sValidator(
      'param',
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        id: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/runtime/acls/:parent_name/entries/:id',
    sValidator(
      'param',
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        id: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/runtime/acme', (c) => { throw new Error('Not implemented') })
  .put(
    '/services/haproxy/runtime/acme',
    sValidator('query', z.object({ certificate: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/backends/:parent_name/servers',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/runtime/backends/:parent_name/servers',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('json', RuntimeAddServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/backends/:parent_name/servers/:name',
    sValidator(
      'param',
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/runtime/backends/:parent_name/servers/:name',
    sValidator(
      'param',
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('json', RuntimeServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/runtime/backends/:parent_name/servers/:name',
    sValidator(
      'param',
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/runtime/info', (c) => { throw new Error('Not implemented') })
  .get(
    '/services/haproxy/runtime/maps',
    sValidator(
      'query',
      z.object({ include_unmanaged: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/maps/:name',
    sValidator('param', z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/runtime/maps/:name',
    sValidator('param', z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ force_sync: z.stringbool().default(false).exactOptional() })),
    sValidator('json', MapEntriesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/runtime/maps/:name',
    sValidator('param', z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        forceDelete: z.stringbool().exactOptional(),
        force_sync: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/maps/:parent_name/entries',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/runtime/maps/:parent_name/entries',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ force_sync: z.stringbool().default(false).exactOptional() })),
    sValidator('json', MapEntriesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/runtime/maps/:parent_name/entries',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ force_sync: z.stringbool().default(false).exactOptional() })),
    sValidator('json', MapEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/maps/:parent_name/entries/:id',
    sValidator(
      'param',
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        id: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/runtime/maps/:parent_name/entries/:id',
    sValidator(
      'param',
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        id: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ force_sync: z.stringbool().default(false).exactOptional() })),
    sValidator('json', z.object({ value: z.string().meta({ description: 'Map value' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/runtime/maps/:parent_name/entries/:id',
    sValidator(
      'param',
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        id: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', z.object({ force_sync: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/runtime/ssl_ca_files', (c) => { throw new Error('Not implemented') })
  .post(
    '/services/haproxy/runtime/ssl_ca_files',
    sValidator(
      'form',
      z.object({ file_upload: z.file().meta({ description: 'CA certificate file' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/ssl_ca_files/:name',
    sValidator('param', z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/runtime/ssl_ca_files/:name',
    sValidator('param', z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('form', z.object({ file_upload: z.file() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/runtime/ssl_ca_files/:name',
    sValidator('param', z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/runtime/ssl_ca_files/:name/entries',
    sValidator('param', z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'form',
      z.object({ file_upload: z.file().meta({ description: 'Payload of the cert entry' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/ssl_ca_files/:name/entries/:index',
    sValidator(
      'param',
      z.object({
        name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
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
      z.object({ file_upload: z.file().meta({ description: 'Certificate file' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/ssl_certs/:name',
    sValidator('param', z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/runtime/ssl_certs/:name',
    sValidator('param', z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('form', z.object({ file_upload: z.file() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/runtime/ssl_certs/:name',
    sValidator('param', z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/runtime/ssl_crl_files', (c) => { throw new Error('Not implemented') })
  .post(
    '/services/haproxy/runtime/ssl_crl_files',
    sValidator('form', z.object({ file_upload: z.file().meta({ description: 'CRL file' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/ssl_crl_files/:name',
    sValidator('param', z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/runtime/ssl_crl_files/:name',
    sValidator('param', z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'form',
      z.object({ file_upload: z.file().meta({ description: 'CRL file contents' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/runtime/ssl_crl_files/:name',
    sValidator('param', z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/runtime/ssl_crt_lists', (c) => { throw new Error('Not implemented') })
  .get(
    '/services/haproxy/runtime/ssl_crt_lists/entries',
    sValidator('query', z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/runtime/ssl_crt_lists/entries',
    sValidator('query', z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('json', SslCrtListEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/runtime/ssl_crt_lists/entries',
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/runtime/stick_tables', (c) => { throw new Error('Not implemented') })
  .get(
    '/services/haproxy/runtime/stick_tables/:name',
    sValidator('param', z.object({ name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/stick_tables/:parent_name/entries',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/runtime/stick_tables/:parent_name/entries',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'json',
      z.object({ data_type: StickTableEntrySchema, key: z.string().regex(/^[^\r\n;#]+$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/sites',
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/sites',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', SiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/sites/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/sites/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', SiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/sites/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/spoe', (c) => { throw new Error('Not implemented') })
  .get(
    '/services/haproxy/spoe/:parent_name/version',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/spoe/spoe_files', (c) => { throw new Error('Not implemented') })
  .post(
    '/services/haproxy/spoe/spoe_files',
    sValidator(
      'form',
      z.object({
        file_upload: z.file().meta({ description: 'The spoe file to upload' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:name',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/spoe/spoe_files/:name',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', SpoeScopeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:name',
    sValidator(
      'param',
      z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/), name: z.string() }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:name',
    sValidator(
      'param',
      z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/), name: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/agents',
    sValidator(
      'param',
      z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/), scope_name: z.string() }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/agents',
    sValidator(
      'param',
      z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/), scope_name: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', SpoeAgentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/agents/:name',
    sValidator(
      'param',
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: z.string(),
        name: z.string(),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/agents/:name',
    sValidator(
      'param',
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: z.string(),
        name: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', SpoeAgentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/agents/:name',
    sValidator(
      'param',
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: z.string(),
        name: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/groups',
    sValidator(
      'param',
      z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/), scope_name: z.string() }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/groups',
    sValidator(
      'param',
      z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/), scope_name: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', SpoeGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/groups/:name',
    sValidator(
      'param',
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: z.string(),
        name: z.string(),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/groups/:name',
    sValidator(
      'param',
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: z.string(),
        name: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', SpoeGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/groups/:name',
    sValidator(
      'param',
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: z.string(),
        name: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/messages',
    sValidator(
      'param',
      z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/), scope_name: z.string() }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/messages',
    sValidator(
      'param',
      z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/), scope_name: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', SpoeMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/messages/:name',
    sValidator(
      'param',
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: z.string(),
        name: z.string(),
      }),
    ),
    sValidator('query', z.object({ transaction_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/messages/:name',
    sValidator(
      'param',
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: z.string(),
        name: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', SpoeMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/messages/:name',
    sValidator(
      'param',
      z.object({
        parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: z.string(),
        name: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        transaction_id: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/transactions',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', z.object({ status: z.enum(['failed', 'in_progress']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/spoe/spoe_files/:parent_name/transactions',
    sValidator('param', z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      z.object({
        version: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/transactions/:id',
    sValidator(
      'param',
      z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/), id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/spoe/spoe_files/:parent_name/transactions/:id',
    sValidator(
      'param',
      z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/), id: z.string() }),
    ),
    sValidator('query', z.object({ force_reload: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/spoe/spoe_files/:parent_name/transactions/:id',
    sValidator(
      'param',
      z.object({ parent_name: z.string().regex(/^[^\r\n<>*;$#&{}"]+$/), id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/stats', (c) => { throw new Error('Not implemented') })
  .get(
    '/services/haproxy/stats/native',
    sValidator(
      'query',
      z.object({
        type: z.enum(['frontend', 'backend', 'server']).exactOptional(),
        name: z.string().exactOptional(),
        parent: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/storage', (c) => { throw new Error('Not implemented') })
  .get('/services/haproxy/storage/general', (c) => { throw new Error('Not implemented') })
  .post(
    '/services/haproxy/storage/general',
    sValidator(
      'form',
      z.object({
        file_upload: z.file().meta({ description: 'General use file content' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/storage/general/:name',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/storage/general/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        skip_reload: z.stringbool().default(false).exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        file_upload: z.file().meta({ description: 'General use file content' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/storage/general/:name',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/storage/maps', (c) => { throw new Error('Not implemented') })
  .post(
    '/services/haproxy/storage/maps',
    sValidator(
      'form',
      z.object({
        file_upload: z.file().meta({ description: 'The map file contents' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/storage/maps/:name',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/storage/maps/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        skip_reload: z.stringbool().default(false).exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/storage/maps/:name',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/storage/ssl_certificates', (c) => { throw new Error('Not implemented') })
  .post(
    '/services/haproxy/storage/ssl_certificates',
    sValidator(
      'query',
      z.object({
        skip_reload: z.stringbool().default(false).exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        file_upload: z
          .file()
          .meta({ description: 'The SSL certificate to upload' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/storage/ssl_certificates/:name',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/storage/ssl_certificates/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        skip_reload: z.stringbool().default(false).exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/storage/ssl_certificates/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        skip_reload: z.stringbool().default(false).exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/storage/ssl_crt_lists', (c) => { throw new Error('Not implemented') })
  .post(
    '/services/haproxy/storage/ssl_crt_lists',
    sValidator('query', z.object({ force_reload: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'form',
      z.object({
        file_upload: z
          .file()
          .meta({ description: 'The certificate list to upload' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/storage/ssl_crt_lists/:name',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/storage/ssl_crt_lists/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        skip_reload: z.stringbool().default(false).exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/storage/ssl_crt_lists/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        skip_reload: z.stringbool().default(false).exactOptional(),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/storage/ssl_crt_lists/:name/entries',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/storage/ssl_crt_lists/:name/entries',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('query', z.object({ force_reload: z.stringbool().default(false).exactOptional() })),
    sValidator('json', SslCrtListEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/storage/ssl_crt_lists/:name/entries',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        certificate: z.string(),
        line_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
        force_reload: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/transactions',
    sValidator('query', z.object({ status: z.enum(['failed', 'in_progress']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/transactions',
    sValidator(
      'query',
      z.object({
        version: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/transactions/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/transactions/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ force_reload: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/transactions/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
