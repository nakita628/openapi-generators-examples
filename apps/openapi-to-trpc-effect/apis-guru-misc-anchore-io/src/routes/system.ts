import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
  getSystem: t.procedure.output(Schema.toStandardSchemaV1(SystemStatusResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSystemErrorCodes: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(AnchoreErrorCodeSchema).annotate({
          description: 'List of Error Code Descriptions',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemFeeds: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(FeedMetadataSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemFeeds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flush: Schema.optionalKey(Schema.Boolean),
          sync: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeedSyncResultsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSystemFeedsFeed: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ feed: Schema.String, enabled: Schema.Boolean })),
    )
    .output(Schema.toStandardSchemaV1(FeedMetadataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSystemFeedsFeed: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ feed: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSystemFeedsFeedGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ feed: Schema.String, group: Schema.String, enabled: Schema.Boolean }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FeedMetadataSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSystemFeedsFeedGroup: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ feed: Schema.String, group: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemPolicySpec: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(GateSpecSchema).annotate({ description: 'List of Gate specifications' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemServices: t.procedure.output(Schema.toStandardSchemaV1(ServiceListSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSystemServicesServicename: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ servicename: Schema.String })))
    .output(Schema.toStandardSchemaV1(ServiceListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemServicesServicenameHostid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ servicename: Schema.String, hostid: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSystemServicesServicenameHostid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ servicename: Schema.String, hostid: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemWebhooksWebhookTypeTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhook_type: Schema.String,
          notification_type: Schema.Literals([
            'tag_update',
            'analysis_update',
            'vuln_update',
            'policy_eval',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('tag_update'))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
