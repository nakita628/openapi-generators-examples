import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  StackCheckRequestV1Schema,
  StackCreateRequestV1Schema,
  StackUpdateRequestV1Schema,
  PostAccessPoliciesRequestSchema,
  PostAccessPolicyRequestSchema,
  PostTokensRequestSchema,
  PostTokenRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/accesspolicies',
    sValidator(
      'query',
      type({
        region: 'string',
        'name?': 'string',
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageCursor?': 'string',
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'realmIdentifier?': 'string',
        'realmType?': 'string',
        'status?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accesspolicies',
    sValidator(
      'query',
      type({
        region: 'string',
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-request-id': 'string' })),
    sValidator('json', PostAccessPoliciesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accesspolicies/config',
    sValidator(
      'query',
      type({
        region: 'string',
        'includeOrgMetadata?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accesspolicies/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        region: 'string',
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accesspolicies/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        region: 'string',
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-request-id': 'string' })),
    sValidator('json', PostAccessPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accesspolicies/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        region: 'string',
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-request-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tokens',
    sValidator(
      'query',
      type({
        region: 'string',
        'accessPolicyId?': 'string',
        'accessPolicyIds?': 'string',
        'accessPolicyName?': 'string',
        'accessPolicyRealmIdentifier?': 'string',
        'accessPolicyRealmType?': 'string',
        'accessPolicyStatus?': 'string',
        'expiresAfter?': 'string',
        'expiresBefore?': 'string',
        'includeExpired?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': 'string',
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageCursor?': 'string',
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tokens',
    sValidator(
      'query',
      type({
        region: 'string',
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-request-id': 'string' })),
    sValidator('json', PostTokensRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tokens/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        region: 'string',
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tokens/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        region: 'string',
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-request-id': 'string' })),
    sValidator('json', PostTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tokens/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        region: 'string',
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-request-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/stacks',
    sValidator(
      'query',
      type({
        org: type('string').describe('slug of the org to restrict the search to'),
        page: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('page to retrieve'),
        pageSize: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('page size to retrieve'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/stacks', sValidator('json', StackCreateRequestV1Schema), (c) => { throw new Error('Not implemented') })
  .post('/v1/stacks/checkUrl', sValidator('json', StackCheckRequestV1Schema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/stacks/:idOrSlug',
    sValidator('param', type({ idOrSlug: type('string').describe('id of the stack to get') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/stacks/:idOrSlug',
    sValidator('param', type({ idOrSlug: type('string').describe('id of the stack to update') })),
    sValidator('json', StackUpdateRequestV1Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/stacks/:idOrSlug',
    sValidator('param', type({ idOrSlug: type('string').describe('id of the stack to delete') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/stacks/:idOrSlug/connections',
    sValidator('param', type({ idOrSlug: type('string').describe('id or slug of the stack') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/stacks/:idOrSlug/readiness',
    sValidator(
      'param',
      type({ idOrSlug: type('string').describe('id of the stack to check readiness') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
