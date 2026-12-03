import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  KeyValyePairSettingsModelSchema,
  PredictorModelGetSchema,
  TableExtractionSettingsModelSchema,
} from '../components'

const t = initTRPC.create()

export const predictorSettingsRouter = t.router({
  getPredictorSettings: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(PredictorModelGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPredictorSettingsScope: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.String })))
    .output(Schema.toStandardSchemaV1(PredictorModelGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePredictorSettingsScope: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPredictorSettingsScope: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope: Schema.String,
          blacklist: Schema.optionalKey(Schema.Struct({})),
          expected_values: Schema.optionalKey(Schema.Struct({})),
          fallback: Schema.optionalKey(Schema.Struct({})),
          key_value_pairs: Schema.optionalKey(KeyValyePairSettingsModelSchema),
          table_extraction_settings: Schema.optionalKey(TableExtractionSettingsModelSchema),
          whitelist: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PredictorModelGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
