import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DetectionHardwareSchema, HwaccelRecommendationSchema } from '../components'

const t = initTRPC.create()

export const hardwareRouter = t.router({
  getHardwareProbe: t.procedure
    .input(type({ 'refresh?': 'boolean' }))
    .output(type(DetectionHardwareSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareHwaccel: t.procedure
    .input(type({ 'detector?': 'string | null', 'codecs?': 'string | null' }))
    .output(HwaccelRecommendationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
