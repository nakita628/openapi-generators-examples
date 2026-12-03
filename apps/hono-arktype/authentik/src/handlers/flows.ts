import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  DeniedActionEnumSchema,
  FlowChallengeResponseRequestSchema,
  FlowDesignationEnumSchema,
  FlowRequestSchema,
  FlowStageBindingRequestSchema,
  InvalidResponseActionEnumSchema,
  PatchedFlowRequestSchema,
  PatchedFlowStageBindingRequestSchema,
  PolicyEngineModeSchema,
} from '../components'

export const flowsHandler = new Hono()
  .get(
    '/flows/bindings/',
    sValidator(
      'query',
      type({
        'evaluate_on_plan?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fsb_uuid?': 'string.uuid',
        'invalid_response_action?': InvalidResponseActionEnumSchema.describe(
          'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.\n\n',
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
        'pbm_uuid?': 'string.uuid',
        'policies?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'policy_engine_mode?': PolicyEngineModeSchema,
        're_evaluate_policies?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'search?': 'string',
        'stage?': 'string.uuid',
        'target?': 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/flows/bindings/', sValidator('json', FlowStageBindingRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/flows/bindings/:fsb_uuid/',
    sValidator('param', type({ fsb_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/flows/bindings/:fsb_uuid/',
    sValidator('param', type({ fsb_uuid: 'string.uuid' })),
    sValidator('json', FlowStageBindingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/flows/bindings/:fsb_uuid/',
    sValidator('param', type({ fsb_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/flows/bindings/:fsb_uuid/',
    sValidator('param', type({ fsb_uuid: 'string.uuid' })),
    sValidator('json', PatchedFlowStageBindingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/bindings/:fsb_uuid/used_by/',
    sValidator('param', type({ fsb_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/executor/:flow_slug/',
    sValidator('param', type({ flow_slug: 'string' })),
    sValidator('query', type({ query: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/flows/executor/:flow_slug/',
    sValidator('param', type({ flow_slug: 'string' })),
    sValidator('query', type({ query: 'string' })),
    sValidator('json', FlowChallengeResponseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/inspector/:flow_slug/',
    sValidator('param', type({ flow_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/instances/',
    sValidator(
      'query',
      type({
        'denied_action?': DeniedActionEnumSchema.describe(
          'Configure what should happen when a flow denies access to a user.\n\n',
        ),
        'designation?': FlowDesignationEnumSchema.describe(
          'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.\n\n',
        ),
        'flow_uuid?': 'string.uuid',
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
        'slug?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/flows/instances/', sValidator('json', FlowRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/flows/instances/:slug/',
    sValidator('param', type({ slug: type('string').describe('Visible in the URL.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/flows/instances/:slug/',
    sValidator('param', type({ slug: type('string').describe('Visible in the URL.') })),
    sValidator('json', FlowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/flows/instances/:slug/',
    sValidator('param', type({ slug: type('string').describe('Visible in the URL.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/flows/instances/:slug/',
    sValidator('param', type({ slug: type('string').describe('Visible in the URL.') })),
    sValidator('json', PatchedFlowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/instances/:slug/diagram/',
    sValidator('param', type({ slug: type('string').describe('Visible in the URL.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/instances/:slug/execute/',
    sValidator('param', type({ slug: type('string').describe('Visible in the URL.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/instances/:slug/export/',
    sValidator('param', type({ slug: type('string').describe('Visible in the URL.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/instances/:slug/used_by/',
    sValidator('param', type({ slug: type('string').describe('Visible in the URL.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/flows/instances/cache_clear/', (c) => { throw new Error('Not implemented') })
  .get('/flows/instances/cache_info/', (c) => { throw new Error('Not implemented') })
