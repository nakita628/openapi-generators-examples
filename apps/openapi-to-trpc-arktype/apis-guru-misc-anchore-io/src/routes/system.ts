import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AnchoreErrorCodeSchema,
  FeedMetadataSchema,
  FeedSyncResultsSchema,
  GateSpecSchema,
  ServiceListSchema,
  SystemStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const systemRouter = t.router({
  getSystem: t.procedure.output(SystemStatusResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSystemErrorCodes: t.procedure
    .output(type(AnchoreErrorCodeSchema).array().describe('List of Error Code Descriptions'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemFeeds: t.procedure.output(type(FeedMetadataSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSystemFeeds: t.procedure
    .input(type({ 'flush?': 'boolean', 'sync?': 'boolean' }))
    .output(FeedSyncResultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSystemFeedsFeed: t.procedure
    .input(type({ feed: 'string', enabled: 'boolean' }))
    .output(FeedMetadataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSystemFeedsFeed: t.procedure.input(type({ feed: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSystemFeedsFeedGroup: t.procedure
    .input(type({ feed: 'string', group: 'string', enabled: 'boolean' }))
    .output(type(FeedMetadataSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSystemFeedsFeedGroup: t.procedure
    .input(type({ feed: 'string', group: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemPolicySpec: t.procedure
    .output(type(GateSpecSchema).array().describe('List of Gate specifications'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemServices: t.procedure.output(ServiceListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSystemServicesServicename: t.procedure
    .input(type({ servicename: 'string' }))
    .output(ServiceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemServicesServicenameHostid: t.procedure
    .input(type({ servicename: 'string', hostid: 'string' }))
    .output(ServiceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSystemServicesServicenameHostid: t.procedure
    .input(type({ servicename: 'string', hostid: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemWebhooksWebhookTypeTest: t.procedure
    .input(
      type({
        webhook_type: 'string',
        'notification_type?': "'tag_update' | 'analysis_update' | 'vuln_update' | 'policy_eval'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
