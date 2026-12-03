import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FeaturesTypesFeatureSchema, TypesDurationSchema } from '../components'

const t = initTRPC.create()

export const featuresRouter = t.router({
  getFeatures: t.procedure
    .input(type({ 'master_timeout?': TypesDurationSchema }))
    .output(type({ features: type(FeaturesTypesFeatureSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeaturesReset: t.procedure
    .input(type({ 'master_timeout?': TypesDurationSchema }))
    .output(type({ features: type(FeaturesTypesFeatureSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
