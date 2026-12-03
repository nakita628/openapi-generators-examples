import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/acme',
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', AcmeProviderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/acme/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/acme/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', AcmeProviderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/acme/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends',
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends',
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', BackendSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', BackendSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/backends/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/acls',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'acl_name?': 'string', 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/acls',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/acls/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/filter_configs',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/filter_configs',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/filter_configs/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/filter_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/filter_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/filter_rules/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/filter_sequences',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/filter_sequences',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/filter_sequences/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/filters',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/filters',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/filters/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/http_after_response_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_after_response_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_after_response_rules/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/http_checks',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_checks',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_checks/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/http_error_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_error_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_error_rules/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/http_request_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_request_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_request_rules/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/http_response_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_response_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/http_response_rules/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/log_targets',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/log_targets',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/log_targets/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/server_switching_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/server_switching_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/server_switching_rules/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/server_templates',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/server_templates',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({ prefix: 'string', parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/server_templates/:prefix',
    sValidator(
      'param',
      type({ prefix: 'string', parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({ prefix: 'string', parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/servers',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/backends/:parent_name/servers',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({ name: 'string', parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/servers/:name',
    sValidator(
      'param',
      type({ name: 'string', parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({ name: 'string', parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/stick_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/stick_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/stick_rules/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/tcp_checks',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/tcp_checks',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/tcp_checks/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/tcp_request_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/tcp_request_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/tcp_request_rules/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/backends/:parent_name/tcp_response_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/tcp_response_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/backends/:parent_name/tcp_response_rules/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/caches',
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/caches',
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', CacheSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/caches/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/caches/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', CacheSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/caches/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/crt_stores',
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/crt_stores',
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', CrtStoreSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/crt_stores/:crt_store/crt_loads',
    sValidator('param', type({ crt_store: 'string' })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/crt_stores/:crt_store/crt_loads',
    sValidator('param', type({ crt_store: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', CrtLoadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/crt_stores/:crt_store/crt_loads/:certificate',
    sValidator('param', type({ crt_store: 'string', certificate: 'string' })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/crt_stores/:crt_store/crt_loads/:certificate',
    sValidator('param', type({ crt_store: 'string', certificate: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', CrtLoadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/crt_stores/:crt_store/crt_loads/:certificate',
    sValidator('param', type({ crt_store: 'string', certificate: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/crt_stores/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/crt_stores/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', CrtStoreSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/crt_stores/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults',
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults',
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', DefaultsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', DefaultsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/defaults/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/acls',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'acl_name?': 'string', 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/acls',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/acls/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/filter_configs',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/filter_configs',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/filter_configs/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/filter_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/filter_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/filter_rules/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/filter_sequences',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/filter_sequences',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/filter_sequences/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/http_after_response_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_after_response_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_after_response_rules/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/http_checks',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_checks',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_checks/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/http_error_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_error_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_error_rules/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/http_request_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_request_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_request_rules/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/http_response_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_response_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/http_response_rules/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/log_targets',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/log_targets',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/log_targets/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/quic_initial_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/quic_initial_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/quic_initial_rules/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_checks',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_checks',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_checks/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_request_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_request_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_request_rules/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_response_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_response_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/defaults/:parent_name/tcp_response_rules/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/fcgi_apps',
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/fcgi_apps',
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', FcgiAppSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/fcgi_apps/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/fcgi_apps/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', FcgiAppSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/fcgi_apps/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/fcgi_apps/:parent_name/acls',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'acl_name?': 'string', 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/fcgi_apps/:parent_name/acls',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/fcgi_apps/:parent_name/acls/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends',
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends',
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', FrontendSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', FrontendSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/frontends/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/acls',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'acl_name?': 'string', 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/acls',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/acls/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/backend_switching_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/backend_switching_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/backend_switching_rules/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/binds',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/binds',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({ name: 'string', parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/binds/:name',
    sValidator(
      'param',
      type({ name: 'string', parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({ name: 'string', parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/captures',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/captures',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/captures/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/filter_configs',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/filter_configs',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/filter_configs/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/filter_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/filter_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/filter_rules/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/filter_sequences',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/filter_sequences',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/filter_sequences/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/filters',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/filters',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/filters/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/force_be_switches',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/force_be_switches',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/force_be_switches/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/http_after_response_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/http_after_response_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/http_after_response_rules/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/http_error_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/http_error_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/http_error_rules/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/http_request_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/http_request_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/http_request_rules/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/http_response_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/http_response_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/http_response_rules/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/log_targets',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/log_targets',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/log_targets/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/quic_initial_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/quic_initial_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/quic_initial_rules/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/ssl_front_uses',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/frontends/:parent_name/ssl_front_uses',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/ssl_front_uses/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/frontends/:parent_name/tcp_request_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/tcp_request_rules',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/frontends/:parent_name/tcp_request_rules/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/global',
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/global',
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', GlobalSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/global/log_targets',
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/global/log_targets',
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/global/log_targets/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/groups',
    sValidator('query', type({ userlist: 'string', 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/groups',
    sValidator(
      'query',
      type({
        userlist: 'string',
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', GroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/groups/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator('query', type({ userlist: 'string', 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/groups/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        userlist: 'string',
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', GroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/groups/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        userlist: 'string',
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/healthchecks',
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/healthchecks',
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', HealthCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/healthchecks/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/healthchecks/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', HealthCheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/healthchecks/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/healthchecks/:parent_name/http_checks',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/healthchecks/:parent_name/http_checks',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/healthchecks/:parent_name/http_checks/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/healthchecks/:parent_name/tcp_checks',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/healthchecks/:parent_name/tcp_checks',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/healthchecks/:parent_name/tcp_checks/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/http_errors_sections',
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/http_errors_sections',
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', HttpErrorsSectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/http_errors_sections/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/http_errors_sections/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', HttpErrorsSectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/http_errors_sections/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/http_hardenings',
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/http_hardenings',
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', HttpHardeningSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/http_hardenings/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/http_hardenings/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', HttpHardeningSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/http_hardenings/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/log_forwards',
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/log_forwards',
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', LogForwardSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/log_forwards/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/log_forwards/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', LogForwardSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/log_forwards/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/log_forwards/:parent_name/binds',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/log_forwards/:parent_name/binds',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({ name: 'string', parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/log_forwards/:parent_name/binds/:name',
    sValidator(
      'param',
      type({ name: 'string', parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({ name: 'string', parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/log_forwards/:parent_name/dgram_binds',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/log_forwards/:parent_name/dgram_binds',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({ name: 'string', parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/log_forwards/:parent_name/dgram_binds/:name',
    sValidator(
      'param',
      type({ name: 'string', parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({ name: 'string', parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/log_forwards/:parent_name/log_targets',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/log_forwards/:parent_name/log_targets',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/log_forwards/:parent_name/log_targets/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/log_profiles',
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/log_profiles',
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', LogProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/log_profiles/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/log_profiles/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', LogProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/log_profiles/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/loggers_sections',
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/loggers_sections',
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', LoggersSectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/loggers_sections/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/loggers_sections/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', LoggersSectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/loggers_sections/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/loggers_sections/:parent_name/log_targets',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/loggers_sections/:parent_name/log_targets',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/loggers_sections/:parent_name/log_targets/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/mailer_entries',
    sValidator('query', type({ mailers_section: 'string', 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/mailer_entries',
    sValidator(
      'query',
      type({
        mailers_section: 'string',
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', MailerEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/mailer_entries/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator('query', type({ mailers_section: 'string', 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/mailer_entries/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        mailers_section: 'string',
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', MailerEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/mailer_entries/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        mailers_section: 'string',
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/mailers_section',
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/mailers_section',
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', MailersSectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/mailers_section/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/mailers_section/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', MailersSectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/mailers_section/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/nameservers',
    sValidator('query', type({ resolver: 'string', 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/nameservers',
    sValidator(
      'query',
      type({
        resolver: 'string',
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', NameserverSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/nameservers/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator('query', type({ resolver: 'string', 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/nameservers/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        resolver: 'string',
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', NameserverSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/nameservers/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        resolver: 'string',
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/peer_entries',
    sValidator('query', type({ peer_section: 'string', 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/peer_entries',
    sValidator(
      'query',
      type({
        peer_section: 'string',
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', PeerEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/peer_entries/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator('query', type({ peer_section: 'string', 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/peer_entries/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        peer_section: 'string',
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', PeerEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/peer_entries/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        peer_section: 'string',
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/peer_section',
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/peer_section',
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', PeerSectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/peer_section/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/peer_section/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/peers/:parent_name/binds',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/peers/:parent_name/binds',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({ name: 'string', parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/peers/:parent_name/binds/:name',
    sValidator(
      'param',
      type({ name: 'string', parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({ name: 'string', parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/peers/:parent_name/log_targets',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/peers/:parent_name/log_targets',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/peers/:parent_name/log_targets/:index',
    sValidator(
      'param',
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/peers/:parent_name/servers',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/peers/:parent_name/servers',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({ name: 'string', parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/peers/:parent_name/servers/:name',
    sValidator(
      'param',
      type({ name: 'string', parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({ name: 'string', parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/peers/:parent_name/tables',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/peers/:parent_name/tables',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({ name: 'string', parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/peers/:parent_name/tables/:name',
    sValidator(
      'param',
      type({ name: 'string', parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({ name: 'string', parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/raw',
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/raw',
    sValidator(
      'query',
      type({
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'skip_version?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'skip_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'only_validate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'x-runtime-actions?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/resolvers',
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/resolvers',
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', ResolverSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/resolvers/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/resolvers/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', ResolverSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/resolvers/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/rings',
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/rings',
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', RingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/rings/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/rings/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', RingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/rings/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/rings/:parent_name/servers',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/rings/:parent_name/servers',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({ name: 'string', parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/rings/:parent_name/servers/:name',
    sValidator(
      'param',
      type({ name: 'string', parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({ name: 'string', parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/traces',
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/traces',
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/traces/entries',
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        'transaction_id?': 'string',
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/userlists',
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', UserlistSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/userlists/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'full_section?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/userlists/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/users',
    sValidator('query', type({ userlist: 'string', 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/configuration/users',
    sValidator(
      'query',
      type({
        userlist: 'string',
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/users/:username',
    sValidator('param', type({ username: 'string' })),
    sValidator('query', type({ userlist: 'string', 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/configuration/users/:username',
    sValidator('param', type({ username: 'string' })),
    sValidator(
      'query',
      type({
        userlist: 'string',
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/configuration/users/:username',
    sValidator('param', type({ username: 'string' })),
    sValidator(
      'query',
      type({
        userlist: 'string',
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/configuration/version',
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/reloads', (c) => { throw new Error('Not implemented') })
  .get(
    '/services/haproxy/reloads/:id',
    sValidator('param', type({ id: type('string').and(/^\d{4}-\d{2}-\d{2}-\d+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/runtime', (c) => { throw new Error('Not implemented') })
  .get('/services/haproxy/runtime/acls', (c) => { throw new Error('Not implemented') })
  .get(
    '/services/haproxy/runtime/acls/:id',
    sValidator('param', type({ id: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/acls/:parent_name/entries',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/runtime/acls/:parent_name/entries',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('json', AclFilesEntriesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/runtime/acls/:parent_name/entries',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('json', AclFileEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/acls/:parent_name/entries/:id',
    sValidator(
      'param',
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        id: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/runtime/acls/:parent_name/entries/:id',
    sValidator(
      'param',
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        id: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/runtime/acme', (c) => { throw new Error('Not implemented') })
  .put(
    '/services/haproxy/runtime/acme',
    sValidator('query', type({ certificate: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/backends/:parent_name/servers',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/runtime/backends/:parent_name/servers',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('json', RuntimeAddServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/backends/:parent_name/servers/:name',
    sValidator(
      'param',
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/runtime/backends/:parent_name/servers/:name',
    sValidator(
      'param',
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator('json', RuntimeServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/runtime/backends/:parent_name/servers/:name',
    sValidator(
      'param',
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/runtime/info', (c) => { throw new Error('Not implemented') })
  .get(
    '/services/haproxy/runtime/maps',
    sValidator(
      'query',
      type({
        'include_unmanaged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/maps/:name',
    sValidator('param', type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/runtime/maps/:name',
    sValidator('param', type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'force_sync?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', MapEntriesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/runtime/maps/:name',
    sValidator('param', type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'forceDelete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force_sync?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/maps/:parent_name/entries',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/runtime/maps/:parent_name/entries',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'force_sync?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', MapEntriesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/runtime/maps/:parent_name/entries',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'force_sync?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        id: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/runtime/maps/:parent_name/entries/:id',
    sValidator(
      'param',
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        id: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'force_sync?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', type({ value: type('string').describe('Map value') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/runtime/maps/:parent_name/entries/:id',
    sValidator(
      'param',
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        id: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'force_sync?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/runtime/ssl_ca_files', (c) => { throw new Error('Not implemented') })
  .post(
    '/services/haproxy/runtime/ssl_ca_files',
    sValidator('form', type({ file_upload: type('File').describe('CA certificate file') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/ssl_ca_files/:name',
    sValidator('param', type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/runtime/ssl_ca_files/:name',
    sValidator('param', type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('form', type({ file_upload: 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/runtime/ssl_ca_files/:name',
    sValidator('param', type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/runtime/ssl_ca_files/:name/entries',
    sValidator('param', type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('form', type({ file_upload: type('File').describe('Payload of the cert entry') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/ssl_ca_files/:name/entries/:index',
    sValidator(
      'param',
      type({
        name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        index: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/runtime/ssl_certs', (c) => { throw new Error('Not implemented') })
  .post(
    '/services/haproxy/runtime/ssl_certs',
    sValidator('form', type({ file_upload: type('File').describe('Certificate file') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/ssl_certs/:name',
    sValidator('param', type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/runtime/ssl_certs/:name',
    sValidator('param', type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('form', type({ file_upload: 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/runtime/ssl_certs/:name',
    sValidator('param', type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/runtime/ssl_crl_files', (c) => { throw new Error('Not implemented') })
  .post(
    '/services/haproxy/runtime/ssl_crl_files',
    sValidator('form', type({ file_upload: type('File').describe('CRL file') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/ssl_crl_files/:name',
    sValidator('param', type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'index?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
          ).or('null'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/runtime/ssl_crl_files/:name',
    sValidator('param', type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('form', type({ file_upload: type('File').describe('CRL file contents') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/runtime/ssl_crl_files/:name',
    sValidator('param', type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/runtime/ssl_crt_lists', (c) => { throw new Error('Not implemented') })
  .get(
    '/services/haproxy/runtime/ssl_crt_lists/entries',
    sValidator('query', type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/runtime/ssl_crt_lists/entries',
    sValidator('query', type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('json', SslCrtListEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/runtime/ssl_crt_lists/entries',
    sValidator(
      'query',
      type({
        name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        cert_file: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        'line_number?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
          ).or('null'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/runtime/stick_tables', (c) => { throw new Error('Not implemented') })
  .get(
    '/services/haproxy/runtime/stick_tables/:name',
    sValidator('param', type({ name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/runtime/stick_tables/:parent_name/entries',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'filter?': type('string').and(/^[^\r\n;#]+$/),
        'key?': type('string').and(/^[^\r\n;#]+$/),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/runtime/stick_tables/:parent_name/entries',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'json',
      type({ data_type: StickTableEntrySchema, key: type('string').and(/^[^\r\n;#]+$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/sites',
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/sites',
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', SiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/sites/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/sites/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', SiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/sites/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/spoe', (c) => { throw new Error('Not implemented') })
  .get(
    '/services/haproxy/spoe/:parent_name/version',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/spoe/spoe_files', (c) => { throw new Error('Not implemented') })
  .post(
    '/services/haproxy/spoe/spoe_files',
    sValidator('form', type({ 'file_upload?': type('File').describe('The spoe file to upload') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:name',
    sValidator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/spoe/spoe_files/:name',
    sValidator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', SpoeScopeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:name',
    sValidator(
      'param',
      type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/), name: 'string' }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:name',
    sValidator(
      'param',
      type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/), name: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/agents',
    sValidator(
      'param',
      type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/), scope_name: 'string' }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/agents',
    sValidator(
      'param',
      type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/), scope_name: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', SpoeAgentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/agents/:name',
    sValidator(
      'param',
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: 'string',
        name: 'string',
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/agents/:name',
    sValidator(
      'param',
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: 'string',
        name: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', SpoeAgentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/agents/:name',
    sValidator(
      'param',
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: 'string',
        name: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/groups',
    sValidator(
      'param',
      type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/), scope_name: 'string' }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/groups',
    sValidator(
      'param',
      type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/), scope_name: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', SpoeGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/groups/:name',
    sValidator(
      'param',
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: 'string',
        name: 'string',
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/groups/:name',
    sValidator(
      'param',
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: 'string',
        name: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', SpoeGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/groups/:name',
    sValidator(
      'param',
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: 'string',
        name: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/messages',
    sValidator(
      'param',
      type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/), scope_name: 'string' }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/messages',
    sValidator(
      'param',
      type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/), scope_name: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', SpoeMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/messages/:name',
    sValidator(
      'param',
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: 'string',
        name: 'string',
      }),
    ),
    sValidator('query', type({ 'transaction_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/messages/:name',
    sValidator(
      'param',
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: 'string',
        name: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', SpoeMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/spoe/spoe_files/:parent_name/scopes/:scope_name/messages/:name',
    sValidator(
      'param',
      type({
        parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/),
        scope_name: 'string',
        name: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'transaction_id?': 'string',
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/transactions',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator('query', type({ 'status?': "'failed' | 'in_progress'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/spoe/spoe_files/:parent_name/transactions',
    sValidator('param', type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/) })),
    sValidator(
      'query',
      type({
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/spoe/spoe_files/:parent_name/transactions/:id',
    sValidator(
      'param',
      type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/), id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/spoe/spoe_files/:parent_name/transactions/:id',
    sValidator(
      'param',
      type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/), id: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/spoe/spoe_files/:parent_name/transactions/:id',
    sValidator(
      'param',
      type({ parent_name: type('string').and(/^[^\r\n<>*;$#&{}"]+$/), id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/stats', (c) => { throw new Error('Not implemented') })
  .get(
    '/services/haproxy/stats/native',
    sValidator(
      'query',
      type({
        'type?': "'frontend' | 'backend' | 'server'",
        'name?': 'string',
        'parent?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/storage', (c) => { throw new Error('Not implemented') })
  .get('/services/haproxy/storage/general', (c) => { throw new Error('Not implemented') })
  .post(
    '/services/haproxy/storage/general',
    sValidator('form', type({ 'file_upload?': type('File').describe('General use file content') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/storage/general/:name',
    sValidator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/storage/general/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'skip_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('form', type({ 'file_upload?': type('File').describe('General use file content') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/storage/general/:name',
    sValidator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/storage/maps', (c) => { throw new Error('Not implemented') })
  .post(
    '/services/haproxy/storage/maps',
    sValidator('form', type({ 'file_upload?': type('File').describe('The map file contents') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/storage/maps/:name',
    sValidator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/storage/maps/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'skip_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/storage/maps/:name',
    sValidator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/storage/ssl_certificates', (c) => { throw new Error('Not implemented') })
  .post(
    '/services/haproxy/storage/ssl_certificates',
    sValidator(
      'query',
      type({
        'skip_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'form',
      type({ 'file_upload?': type('File').describe('The SSL certificate to upload') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/storage/ssl_certificates/:name',
    sValidator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/storage/ssl_certificates/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'skip_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/storage/ssl_certificates/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'skip_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'form',
      type({ 'file_upload?': type('File').describe('The certificate list to upload') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/storage/ssl_crt_lists/:name',
    sValidator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/haproxy/storage/ssl_crt_lists/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'skip_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/storage/ssl_crt_lists/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'skip_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/storage/ssl_crt_lists/:name/entries',
    sValidator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/storage/ssl_crt_lists/:name/entries',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', SslCrtListEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/storage/ssl_crt_lists/:name/entries',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        certificate: 'string',
        line_number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/haproxy/transactions',
    sValidator('query', type({ 'status?': "'failed' | 'in_progress'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/haproxy/transactions',
    sValidator(
      'query',
      type({
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/haproxy/transactions/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/services/haproxy/transactions/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'force_reload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/haproxy/transactions/:id',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
