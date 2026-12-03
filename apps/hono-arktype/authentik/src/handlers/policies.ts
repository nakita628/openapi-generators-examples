import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  DummyPolicyRequestSchema,
  EventActionsSchema,
  EventMatcherPolicyRequestSchema,
  ExpressionPolicyRequestSchema,
  GeoIPPolicyRequestSchema,
  PasswordExpiryPolicyRequestSchema,
  PasswordPolicyRequestSchema,
  PatchedDummyPolicyRequestSchema,
  PatchedEventMatcherPolicyRequestSchema,
  PatchedExpressionPolicyRequestSchema,
  PatchedGeoIPPolicyRequestSchema,
  PatchedPasswordExpiryPolicyRequestSchema,
  PatchedPasswordPolicyRequestSchema,
  PatchedPolicyBindingRequestSchema,
  PatchedReputationPolicyRequestSchema,
  PatchedUniquePasswordPolicyRequestSchema,
  PolicyBindingRequestSchema,
  PolicyTestRequestSchema,
  ReputationPolicyRequestSchema,
  UniquePasswordPolicyRequestSchema,
} from '../components'

export const policiesHandler = new Hono()
  .get(
    '/policies/all/',
    sValidator(
      'query',
      type({
        'bindings__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'promptstage__isnull?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/all/:policy_uuid/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/all/:policy_uuid/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/policies/all/:policy_uuid/test/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    sValidator('json', PolicyTestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/all/:policy_uuid/used_by/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/policies/all/cache_clear/', (c) => { throw new Error('Not implemented') })
  .get('/policies/all/cache_info/', (c) => { throw new Error('Not implemented') })
  .get('/policies/all/types/', (c) => { throw new Error('Not implemented') })
  .get(
    '/policies/bindings/',
    sValidator(
      'query',
      type({
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'policy?': 'string.uuid',
        'policy__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search?': 'string',
        'target?': 'string.uuid',
        'target_in?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'timeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/policies/bindings/', sValidator('json', PolicyBindingRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/policies/bindings/:policy_binding_uuid/',
    sValidator('param', type({ policy_binding_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/policies/bindings/:policy_binding_uuid/',
    sValidator('param', type({ policy_binding_uuid: 'string.uuid' })),
    sValidator('json', PolicyBindingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/bindings/:policy_binding_uuid/',
    sValidator('param', type({ policy_binding_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/policies/bindings/:policy_binding_uuid/',
    sValidator('param', type({ policy_binding_uuid: 'string.uuid' })),
    sValidator('json', PatchedPolicyBindingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/bindings/:policy_binding_uuid/used_by/',
    sValidator('param', type({ policy_binding_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/dummy/',
    sValidator(
      'query',
      type({
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'execution_logging?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'policy_uuid?': 'string.uuid',
        'result?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search?': 'string',
        'wait_max?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'wait_min?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/policies/dummy/', sValidator('json', DummyPolicyRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/policies/dummy/:policy_uuid/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/policies/dummy/:policy_uuid/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    sValidator('json', DummyPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/dummy/:policy_uuid/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/policies/dummy/:policy_uuid/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    sValidator('json', PatchedDummyPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/dummy/:policy_uuid/used_by/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/event_matcher/',
    sValidator(
      'query',
      type({
        'action?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(EventActionsSchema)
            .or('null')
            .describe(
              'Match created events with this action type. When left empty, all action types will be matched.\n\n',
            ),
        ),
        'app?': 'string',
        'client_ip?': 'string',
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'execution_logging?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'model?': 'string',
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'policy_uuid?': 'string.uuid',
        'query?': 'string',
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/policies/event_matcher/', sValidator('json', EventMatcherPolicyRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/policies/event_matcher/:policy_uuid/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/policies/event_matcher/:policy_uuid/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    sValidator('json', EventMatcherPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/event_matcher/:policy_uuid/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/policies/event_matcher/:policy_uuid/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    sValidator('json', PatchedEventMatcherPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/event_matcher/:policy_uuid/used_by/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/expression/',
    sValidator(
      'query',
      type({
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'execution_logging?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'expression?': 'string',
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'policy_uuid?': 'string.uuid',
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/policies/expression/', sValidator('json', ExpressionPolicyRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/policies/expression/:policy_uuid/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/policies/expression/:policy_uuid/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    sValidator('json', ExpressionPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/expression/:policy_uuid/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/policies/expression/:policy_uuid/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    sValidator('json', PatchedExpressionPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/expression/:policy_uuid/used_by/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/geoip/',
    sValidator(
      'query',
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/policies/geoip/', sValidator('json', GeoIPPolicyRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/policies/geoip/:policy_uuid/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/policies/geoip/:policy_uuid/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    sValidator('json', GeoIPPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/geoip/:policy_uuid/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/policies/geoip/:policy_uuid/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    sValidator('json', PatchedGeoIPPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/geoip/:policy_uuid/used_by/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/policies/geoip_iso3166/', (c) => { throw new Error('Not implemented') })
  .get(
    '/policies/password/',
    sValidator(
      'query',
      type({
        'amount_digits?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'amount_lowercase?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'amount_symbols?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'amount_uppercase?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'check_have_i_been_pwned?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'check_static_rules?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'check_zxcvbn?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'error_message?': 'string',
        'execution_logging?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hibp_allowed_count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'length_min?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'password_field?': 'string',
        'policy_uuid?': 'string.uuid',
        'search?': 'string',
        'symbol_charset?': 'string',
        'zxcvbn_score_threshold?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/policies/password/', sValidator('json', PasswordPolicyRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/policies/password/:policy_uuid/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/policies/password/:policy_uuid/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    sValidator('json', PasswordPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/password/:policy_uuid/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/policies/password/:policy_uuid/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    sValidator('json', PatchedPasswordPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/password/:policy_uuid/used_by/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/password_expiry/',
    sValidator(
      'query',
      type({
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'days?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'deny_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'execution_logging?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'policy_uuid?': 'string.uuid',
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/policies/password_expiry/',
    sValidator('json', PasswordExpiryPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/password_expiry/:policy_uuid/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/policies/password_expiry/:policy_uuid/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    sValidator('json', PasswordExpiryPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/password_expiry/:policy_uuid/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/policies/password_expiry/:policy_uuid/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    sValidator('json', PatchedPasswordExpiryPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/password_expiry/:policy_uuid/used_by/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/reputation/',
    sValidator(
      'query',
      type({
        'check_ip?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'check_username?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'execution_logging?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'policy_uuid?': 'string.uuid',
        'search?': 'string',
        'threshold?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/policies/reputation/', sValidator('json', ReputationPolicyRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/policies/reputation/:policy_uuid/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/policies/reputation/:policy_uuid/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    sValidator('json', ReputationPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/reputation/:policy_uuid/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/policies/reputation/:policy_uuid/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    sValidator('json', PatchedReputationPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/reputation/:policy_uuid/used_by/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/reputation/scores/',
    sValidator(
      'query',
      type({
        'identifier?': 'string',
        'identifier_in?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'ip?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'score?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/reputation/scores/:reputation_uuid/',
    sValidator('param', type({ reputation_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/reputation/scores/:reputation_uuid/',
    sValidator('param', type({ reputation_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/reputation/scores/:reputation_uuid/used_by/',
    sValidator('param', type({ reputation_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/unique_password/',
    sValidator(
      'query',
      type({
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'execution_logging?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'name?': 'string',
        'num_historical_passwords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'password_field?': 'string',
        'policy_uuid?': 'string.uuid',
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/policies/unique_password/',
    sValidator('json', UniquePasswordPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/unique_password/:policy_uuid/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/policies/unique_password/:policy_uuid/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    sValidator('json', UniquePasswordPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/unique_password/:policy_uuid/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/policies/unique_password/:policy_uuid/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    sValidator('json', PatchedUniquePasswordPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/unique_password/:policy_uuid/used_by/',
    sValidator('param', type({ policy_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
