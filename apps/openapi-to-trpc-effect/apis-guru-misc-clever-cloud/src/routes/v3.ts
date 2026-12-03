import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const v3Router = t.router({
  getV3LogsAppId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3LogsAppIdDrains: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3LogsAppIdDrains: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3LogsAppIdDrainsIdOrUrl: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3LogsAppIdDrainsIdOrUrl: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3LogsAppIdLogsChunked: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3LogsAppIdLogsSocket: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
