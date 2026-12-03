import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  KeyValyePairSettingsModelSchema,
  PredictorModelGetSchema,
  TableExtractionSettingsModelSchema,
} from '../components'

const t = initTRPC.create()

export const predictorSettingsRouter = t.router({
  getPredictorSettings: t.procedure.output(type(PredictorModelGetSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPredictorSettingsScope: t.procedure
    .input(type({ scope: 'string' }))
    .output(PredictorModelGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePredictorSettingsScope: t.procedure.input(type({ scope: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPredictorSettingsScope: t.procedure
    .input(
      type({
        scope: 'string',
        'blacklist?': type({}),
        'expected_values?': type({}),
        'fallback?': type({}),
        'key_value_pairs?': KeyValyePairSettingsModelSchema,
        'table_extraction_settings?': TableExtractionSettingsModelSchema,
        'whitelist?': type({}),
      }),
    )
    .output(PredictorModelGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
