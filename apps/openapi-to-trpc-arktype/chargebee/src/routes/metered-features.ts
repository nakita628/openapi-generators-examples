import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MeterSchema } from '../components'

const t = initTRPC.create()

export const meteredFeaturesRouter = t.router({
  postMeteredFeaturesMeteredFeatureIdReactivateCommand: t.procedure
    .input(type({ 'metered-feature-id': 'string' }))
    .output(
      type({
        meter: MeterSchema.describe(
          'Resource object representing the meter for the metered feature.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeteredFeaturesMeteredFeatureIdDelete: t.procedure
    .input(type({ 'metered-feature-id': 'string' }))
    .output(
      type({
        meter: MeterSchema.describe(
          'Resource object representing the meter for the metered feature.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeteredFeatures: t.procedure
    .output(
      type({
        meter: MeterSchema.describe(
          'Resource object representing the meter for the metered feature.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeteredFeaturesMeteredFeatureIdArchiveCommand: t.procedure
    .input(type({ 'metered-feature-id': 'string' }))
    .output(
      type({
        meter: MeterSchema.describe(
          'Resource object representing the meter for the metered feature.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
