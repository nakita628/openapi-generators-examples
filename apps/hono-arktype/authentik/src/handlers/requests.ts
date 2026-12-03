import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AgentGrantRequestCreateRequestSchema,
  GrantRequestCreateRequestSchema,
  PatchedGrantRequestFulfillRequestSchema,
  PatchedRequestRuleBindingRequestSchema,
  PatchedRequestRuleChildBindingRequestSchema,
  PatchedRequestRuleRequestSchema,
  RequestRuleBindingRequestSchema,
  RequestRuleChildBindingRequestSchema,
  RequestRuleRequestSchema,
  RequestStatusSchema,
} from '../components'

export const requestsHandler = new Hono()
  .get(
    '/requests/grant-requests/',
    sValidator(
      'query',
      type({
        'agent_owner?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created_by?': type('string').pipe((data, ctx) => {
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
        'search?': 'string',
        'status?': RequestStatusSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/requests/grant-requests/', sValidator('json', GrantRequestCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/requests/grant-requests/:uuid/',
    sValidator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/requests/grant-requests/:uuid/',
    sValidator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/requests/grant-requests/:uuid/fulfill/',
    sValidator('param', type({ uuid: 'string.uuid' })),
    sValidator('json', PatchedGrantRequestFulfillRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/requests/grant-requests/:uuid/revoke/',
    sValidator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/requests/grant-requests/agent/',
    sValidator('json', AgentGrantRequestCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/requests/grant-requests/pending_review/',
    sValidator(
      'query',
      type({
        'agent_owner?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created_by?': type('string').pipe((data, ctx) => {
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
        'search?': 'string',
        'status?': RequestStatusSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/requests/rule-bindings/',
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
        'rule?': 'string.uuid',
        'search?': 'string',
        'target?': 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/requests/rule-bindings/', sValidator('json', RequestRuleBindingRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/requests/rule-bindings/:uuid/',
    sValidator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/requests/rule-bindings/:uuid/',
    sValidator('param', type({ uuid: 'string.uuid' })),
    sValidator('json', RequestRuleBindingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/requests/rule-bindings/:uuid/',
    sValidator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/requests/rule-bindings/:uuid/',
    sValidator('param', type({ uuid: 'string.uuid' })),
    sValidator('json', PatchedRequestRuleBindingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/requests/rule-bindings/:uuid/used_by/',
    sValidator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/requests/rule-child-bindings/',
    sValidator(
      'query',
      type({
        'binding?': 'string.uuid',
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
        'target?': 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/requests/rule-child-bindings/',
    sValidator('json', RequestRuleChildBindingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/requests/rule-child-bindings/:uuid/',
    sValidator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/requests/rule-child-bindings/:uuid/',
    sValidator('param', type({ uuid: 'string.uuid' })),
    sValidator('json', RequestRuleChildBindingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/requests/rule-child-bindings/:uuid/',
    sValidator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/requests/rule-child-bindings/:uuid/',
    sValidator('param', type({ uuid: 'string.uuid' })),
    sValidator('json', PatchedRequestRuleChildBindingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/requests/rule-child-bindings/:uuid/used_by/',
    sValidator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/requests/rules/',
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
        'pbm_uuid?': 'string.uuid',
        'request_flow__slug?': 'string',
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/requests/rules/', sValidator('json', RequestRuleRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/requests/rules/:uuid/', sValidator('param', type({ uuid: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/requests/rules/:uuid/',
    sValidator('param', type({ uuid: 'string.uuid' })),
    sValidator('json', RequestRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/requests/rules/:uuid/', sValidator('param', type({ uuid: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/requests/rules/:uuid/',
    sValidator('param', type({ uuid: 'string.uuid' })),
    sValidator('json', PatchedRequestRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/requests/rules/:uuid/used_by/',
    sValidator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
