import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BucketsSchema, HealthCheckSchema, SourceSchema, SourcesSchema } from '../components'

const t = initTRPC.create()

export const sourcesRouter = t.router({
  getSources: t.procedure
    .input(type({ 'org?': 'string' }))
    .output(SourcesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSources: t.procedure
    .input(SourceSchema)
    .output(SourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesSourceID: t.procedure
    .input(type({ sourceID: 'string' }))
    .output(SourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourcesSourceID: t.procedure.input(type({ sourceID: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSourcesSourceID: t.procedure
    .input(
      type({
        sourceID: 'string',
        'default?': 'boolean',
        'defaultRP?': 'string',
        'id?': 'string',
        'insecureSkipVerify?': 'boolean',
        'languages?': type("'flux' | 'influxql'").array(),
        'links?': type({
          'buckets?': 'string',
          'health?': 'string',
          'query?': 'string',
          'self?': 'string',
        }),
        'metaUrl?': 'string.url',
        'name?': 'string',
        'orgID?': 'string',
        'password?': 'string',
        'sharedSecret?': 'string',
        'telegraf?': 'string',
        'token?': 'string',
        'type?': "'v1' | 'v2' | 'self'",
        'url?': 'string.url',
        'username?': 'string',
      }),
    )
    .output(SourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesSourceIDBuckets: t.procedure
    .input(type({ sourceID: 'string', 'org?': 'string' }))
    .output(BucketsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourcesSourceIDHealth: t.procedure
    .input(type({ sourceID: 'string' }))
    .output(HealthCheckSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
