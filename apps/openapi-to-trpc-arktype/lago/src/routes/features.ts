import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FeatureBaseInputSchema,
  FeatureCreateInputSchema,
  FeatureSchema,
  FeaturesPaginatedSchema,
} from '../components'

const t = initTRPC.create()

export const featuresRouter = t.router({
  getFeatures: t.procedure
    .input(
      type({ 'page?': 'number.integer', 'per_page?': 'number.integer', 'search_term?': 'string' }),
    )
    .output(FeaturesPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeatures: t.procedure
    .input(FeatureCreateInputSchema)
    .output(FeatureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeaturesCode: t.procedure
    .input(type({ code: 'string' }))
    .output(FeatureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFeaturesCode: t.procedure
    .input(type({ code: 'string', feature: FeatureBaseInputSchema }))
    .output(FeatureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFeaturesCode: t.procedure
    .input(type({ code: 'string' }))
    .output(FeatureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFeaturesCodePrivilegesPrivilegeCode: t.procedure
    .input(type({ code: 'string', privilege_code: 'string' }))
    .output(FeatureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
