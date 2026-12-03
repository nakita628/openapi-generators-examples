import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EdgeConfigItemSchema, EdgeConfigTokenSchema } from '../components'

const t = initTRPC.create()

export const edgeConfigRouter = t.router({
  getEdgeConfig: t.procedure
    .input(type({ 'teamId?': 'string' }))
    .output(
      type({
        'createdAt?': 'number | null',
        'creator?': 'string',
        'domain?': 'string',
        'id?': 'string',
        itemCount: 'number',
        'name?': 'string',
        'recordType?': "'A' | 'AAAA' | 'ALIAS' | 'CAA' | 'CNAME' | 'MX' | 'SRV' | 'TXT' | 'NS'",
        sizeInBytes: 'number',
        'ttl?': 'number',
        'type?': "'record' | 'record-sys'",
        'value?': 'string',
      }).describe('List of all edge configs.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEdgeConfig: t.procedure
    .input(
      type({
        'teamId?': 'string',
        'items?': type({
          '[string]': type(
            type(type(type(type('string').or('number')).or('boolean')).or('null')).or(type({})),
          ).or(
            type(
              type(type(type(type('string').or('number')).or('boolean')).or('null')).or(type({})),
            ).array(),
          ),
        }).narrow((data) => Object.keys(data).every((key) => new RegExp('^[\\\\w-]+$').test(key))),
        slug: type('string')
          .and(/^[\\w-]+$/)
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      }),
    )
    .output(
      type({
        'blocking?': 'boolean',
        'completedAt?': 'number',
        'conclusion?': "'canceled' | 'failed' | 'neutral' | 'succeeded' | 'skipped' | 'stale'",
        'createdAt?': 'number',
        'deploymentId?': 'string',
        'detailsUrl?': 'string',
        'externalId?': 'string',
        'id?': 'string',
        'integrationId?': 'string',
        itemCount: 'number',
        'name?': 'string',
        'output?': type({
          'metrics?': type({
            CLS: type({
              'previousValue?': 'number',
              source: "'web-vitals'",
              value: 'number | null',
            }),
            FCP: type({
              'previousValue?': 'number',
              source: "'web-vitals'",
              value: 'number | null',
            }),
            LCP: type({
              'previousValue?': 'number',
              source: "'web-vitals'",
              value: 'number | null',
            }),
            TBT: type({
              'previousValue?': 'number',
              source: "'web-vitals'",
              value: 'number | null',
            }),
            'virtualExperienceScore?': type({
              'previousValue?': 'number',
              source: "'web-vitals'",
              value: 'number | null',
            }),
          }),
        }),
        'path?': 'string',
        'rerequestable?': 'boolean',
        sizeInBytes: 'number',
        'startedAt?': 'number',
        'status?': "'registered' | 'running' | 'completed'",
        'updatedAt?': 'number',
      }).describe('An Edge Config'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEdgeConfigEdgeConfigId: t.procedure
    .input(type({ edgeConfigId: 'string', 'teamId?': 'string' }))
    .output(
      type({
        'createdAt?': 'number | null',
        'creator?': 'string',
        'domain?': 'string',
        'id?': 'string',
        itemCount: 'number',
        'name?': 'string',
        'recordType?': "'A' | 'AAAA' | 'ALIAS' | 'CAA' | 'CNAME' | 'MX' | 'SRV' | 'TXT' | 'NS'",
        sizeInBytes: 'number',
        'ttl?': 'number',
        'type?': "'record' | 'record-sys'",
        'value?': 'string',
      }).describe('The EdgeConfig.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEdgeConfigEdgeConfigId: t.procedure
    .input(
      type({
        edgeConfigId: 'string',
        'teamId?': 'string',
        slug: type('string')
          .and(/^[\\w-]+$/)
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      }),
    )
    .output(
      type({
        'blocking?': 'boolean',
        'completedAt?': 'number',
        'conclusion?': "'canceled' | 'failed' | 'neutral' | 'succeeded' | 'skipped' | 'stale'",
        'createdAt?': 'number',
        'deploymentId?': 'string',
        'detailsUrl?': 'string',
        'externalId?': 'string',
        'id?': 'string',
        'integrationId?': 'string',
        itemCount: 'number',
        'name?': 'string',
        'output?': type({
          'metrics?': type({
            CLS: type({
              'previousValue?': 'number',
              source: "'web-vitals'",
              value: 'number | null',
            }),
            FCP: type({
              'previousValue?': 'number',
              source: "'web-vitals'",
              value: 'number | null',
            }),
            LCP: type({
              'previousValue?': 'number',
              source: "'web-vitals'",
              value: 'number | null',
            }),
            TBT: type({
              'previousValue?': 'number',
              source: "'web-vitals'",
              value: 'number | null',
            }),
            'virtualExperienceScore?': type({
              'previousValue?': 'number',
              source: "'web-vitals'",
              value: 'number | null',
            }),
          }),
        }),
        'path?': 'string',
        'rerequestable?': 'boolean',
        sizeInBytes: 'number',
        'startedAt?': 'number',
        'status?': "'registered' | 'running' | 'completed'",
        'updatedAt?': 'number',
      }).describe('An Edge Config'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEdgeConfigEdgeConfigId: t.procedure
    .input(type({ edgeConfigId: 'string', 'teamId?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEdgeConfigEdgeConfigIdItemEdgeConfigItemKey: t.procedure
    .input(type({ edgeConfigId: 'string', edgeConfigItemKey: 'string', 'teamId?': 'string' }))
    .output(EdgeConfigItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEdgeConfigEdgeConfigIdItems: t.procedure
    .input(type({ edgeConfigId: 'string', 'teamId?': 'string' }))
    .output(EdgeConfigItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEdgeConfigEdgeConfigIdItems: t.procedure
    .input(
      type({
        edgeConfigId: 'string',
        'teamId?': 'string',
        items: type(
          type(
            type({
              key: type('string')
                .and(/^[\\w-]+$/)
                .narrow(
                  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                ),
              operation: "'create' | 'update' | 'upsert'",
              value: type(
                type(type(type(type('string').or('number')).or('boolean')).or('null')).or(type({})),
              ).or(
                type(
                  type(type(type(type('string').or('number')).or('boolean')).or('null')).or(
                    type({}),
                  ),
                ).array(),
              ),
            }),
          ).or(
            type({
              key: type('string')
                .and(/^[\\w-]+$/)
                .narrow(
                  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                ),
              operation: "'delete'",
            }),
          ),
        ).array(),
      }),
    )
    .output(type({ status: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEdgeConfigEdgeConfigIdToken: t.procedure
    .input(
      type({
        edgeConfigId: 'string',
        'teamId?': 'string',
        label: type('string').narrow(
          (data, ctx) => [...data].length <= 52 || ctx.mustBe('at most 52 characters'),
        ),
      }),
    )
    .output(type({ id: 'string', token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEdgeConfigEdgeConfigIdTokenToken: t.procedure
    .input(type({ edgeConfigId: 'string', token: 'string', 'teamId?': 'string' }))
    .output(EdgeConfigTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEdgeConfigEdgeConfigIdTokens: t.procedure
    .input(type({ edgeConfigId: 'string', 'teamId?': 'string' }))
    .output(EdgeConfigTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEdgeConfigEdgeConfigIdTokens: t.procedure
    .input(type({ edgeConfigId: 'string', 'teamId?': 'string', tokens: 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
