import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        region: z.string(),
        name: z.string().exactOptional(),
        orgId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageCursor: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        realmIdentifier: z.string().exactOptional(),
        realmType: z.string().exactOptional(),
        status: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accesspolicies',
    sValidator(
      'query',
      z.object({
        region: z.string(),
        orgId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.string() })),
    sValidator('json', PostAccessPoliciesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accesspolicies/config',
    sValidator(
      'query',
      z.object({
        region: z.string(),
        includeOrgMetadata: z.stringbool().exactOptional(),
        orgId: z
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
    '/v1/accesspolicies/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        region: z.string(),
        orgId: z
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
    '/v1/accesspolicies/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        region: z.string(),
        orgId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.string() })),
    sValidator('json', PostAccessPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accesspolicies/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        region: z.string(),
        orgId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tokens',
    sValidator(
      'query',
      z.object({
        region: z.string(),
        accessPolicyId: z.string().exactOptional(),
        accessPolicyIds: z.string().exactOptional(),
        accessPolicyName: z.string().exactOptional(),
        accessPolicyRealmIdentifier: z.string().exactOptional(),
        accessPolicyRealmType: z.string().exactOptional(),
        accessPolicyStatus: z.string().exactOptional(),
        expiresAfter: z.string().exactOptional(),
        expiresBefore: z.string().exactOptional(),
        includeExpired: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        orgId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageCursor: z.string().exactOptional(),
        pageSize: z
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
    '/v1/tokens',
    sValidator(
      'query',
      z.object({
        region: z.string(),
        orgId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.string() })),
    sValidator('json', PostTokensRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tokens/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        region: z.string(),
        orgId: z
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
    '/v1/tokens/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        region: z.string(),
        orgId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.string() })),
    sValidator('json', PostTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tokens/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        region: z.string(),
        orgId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/stacks',
    sValidator(
      'query',
      z.object({
        org: z.string().meta({ description: 'slug of the org to restrict the search to' }),
        page: z.coerce
          .bigint()
          .pipe(z.int64())
          .default(1n)
          .meta({ description: 'page to retrieve' }),
        pageSize: z.coerce
          .bigint()
          .pipe(z.int64())
          .default(10n)
          .meta({ description: 'page size to retrieve' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/stacks', sValidator('json', StackCreateRequestV1Schema), (c) => { throw new Error('Not implemented') })
  .post('/v1/stacks/checkUrl', sValidator('json', StackCheckRequestV1Schema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/stacks/:idOrSlug',
    sValidator(
      'param',
      z.object({ idOrSlug: z.string().meta({ description: 'id of the stack to get' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/stacks/:idOrSlug',
    sValidator(
      'param',
      z.object({ idOrSlug: z.string().meta({ description: 'id of the stack to update' }) }),
    ),
    sValidator('json', StackUpdateRequestV1Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/stacks/:idOrSlug',
    sValidator(
      'param',
      z.object({ idOrSlug: z.string().meta({ description: 'id of the stack to delete' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/stacks/:idOrSlug/connections',
    sValidator(
      'param',
      z.object({ idOrSlug: z.string().meta({ description: 'id or slug of the stack' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/stacks/:idOrSlug/readiness',
    sValidator(
      'param',
      z.object({
        idOrSlug: z.string().meta({ description: 'id of the stack to check readiness' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
