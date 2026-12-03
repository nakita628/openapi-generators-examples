import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SamplingModelGetSchema } from '../components'

const t = initTRPC.create()

export const samplingSettingsRouter = t.router({
  getSamplingSettings: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(SamplingModelGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSamplingSettingsScope: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.String })))
    .output(Schema.toStandardSchemaV1(SamplingModelGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSamplingSettingsScope: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSamplingSettingsScope: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope: Schema.String,
          auto_reject_FFR: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          auto_submit_FFR: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          second_pass_FFR: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          second_pass_STP: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SamplingModelGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
