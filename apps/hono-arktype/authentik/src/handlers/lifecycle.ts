import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  LifecycleIterationRequestSchema,
  LifecycleRuleRequestSchema,
  OffboardingActionEnumSchema,
  OffboardingStatusEnumSchema,
  PatchedLifecycleRuleRequestSchema,
  PatchedUserExpirationRuleRequestSchema,
  ReviewRequestSchema,
  UserExpirationRuleRequestSchema,
  UserOffboardingRequestSchema,
} from '../components'

export const lifecycleHandler = new Hono()
  .post('/lifecycle/iterations/', sValidator('json', LifecycleIterationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/lifecycle/iterations/latest/:content_type/:object_id/',
    sValidator(
      'param',
      type({
        content_type: type('string').and(/^[^\/]+$/),
        object_id: type('string').and(/^[^\/]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'ordering?': 'string',
        'search?': 'string',
        'user_is_reviewer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lifecycle/iterations/open/',
    sValidator(
      'query',
      type({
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
        'user_is_reviewer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/lifecycle/reviews/', sValidator('json', ReviewRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/lifecycle/rules/',
    sValidator(
      'query',
      type({
        'content_type__model?': 'string',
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
  .post('/lifecycle/rules/', sValidator('json', LifecycleRuleRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/lifecycle/rules/:id/', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/lifecycle/rules/:id/',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', LifecycleRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/lifecycle/rules/:id/', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/lifecycle/rules/:id/',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', PatchedLifecycleRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lifecycle/user_expiration_rules/',
    sValidator(
      'query',
      type({
        'action?': OffboardingActionEnumSchema,
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'group?': 'string.uuid',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pbm_uuid?': 'string.uuid',
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lifecycle/user_expiration_rules/',
    sValidator('json', UserExpirationRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lifecycle/user_expiration_rules/:id/',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lifecycle/user_expiration_rules/:id/',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', UserExpirationRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/lifecycle/user_expiration_rules/:id/',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/lifecycle/user_expiration_rules/:id/',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', PatchedUserExpirationRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lifecycle/user_expiration_rules/:id/preview/',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lifecycle/user_expiration_rules/:id/preview/',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', UserExpirationRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lifecycle/user_expiration_rules/:id/used_by/',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lifecycle/user_offboarding/',
    sValidator(
      'query',
      type({
        'action?': OffboardingActionEnumSchema,
        'generated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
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
        'rule?': 'string.uuid',
        'rule__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search?': 'string',
        'status?': OffboardingStatusEnumSchema,
        'user__uuid?': 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/lifecycle/user_offboarding/', sValidator('json', UserOffboardingRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/lifecycle/user_offboarding/:id/',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/lifecycle/user_offboarding/:id/',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
