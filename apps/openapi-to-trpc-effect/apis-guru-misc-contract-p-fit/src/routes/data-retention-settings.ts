import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DataRetentionAtomModelSchema, DataRetentionModelSchema } from '../components'

const t = initTRPC.create()

export const dataRetentionSettingsRouter = t.router({
  getDataRetentionSettings: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(DataRetentionModelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataRetentionSettingsLevelId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ level: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DataRetentionModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataRetentionSettingsLevelId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ level: Schema.String, id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDataRetentionSettingsLevelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          level: Schema.String,
          id: Schema.String,
          settings: Schema.optionalKey(Schema.Array(DataRetentionAtomModelSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DataRetentionModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
