import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  DashboardSettingsModelGetSchema,
  DashboardSettingsModelPatchSchema,
  ReviewSettingsModelGetSchema,
  ReviewSettingsModelPatchSchema,
} from '../components'

const t = initTRPC.create()

export const settingsRouter = t.router({
  getSettingsDashboard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope: Schema.optionalKey(Schema.String),
          full: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DashboardSettingsModelGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSettingsDashboard: t.procedure
    .input(Schema.toStandardSchemaV1(DashboardSettingsModelPatchSchema))
    .output(Schema.toStandardSchemaV1(DashboardSettingsModelGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsReview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope: Schema.optionalKey(Schema.String),
          full: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReviewSettingsModelGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSettingsReview: t.procedure
    .input(Schema.toStandardSchemaV1(ReviewSettingsModelPatchSchema))
    .output(Schema.toStandardSchemaV1(ReviewSettingsModelGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
