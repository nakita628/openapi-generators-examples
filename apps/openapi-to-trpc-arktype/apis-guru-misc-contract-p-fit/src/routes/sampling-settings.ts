import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SamplingModelGetSchema } from '../components'

const t = initTRPC.create()

export const samplingSettingsRouter = t.router({
  getSamplingSettings: t.procedure.output(type(SamplingModelGetSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSamplingSettingsScope: t.procedure
    .input(type({ scope: 'string' }))
    .output(SamplingModelGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSamplingSettingsScope: t.procedure.input(type({ scope: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSamplingSettingsScope: t.procedure
    .input(
      type({
        scope: 'string',
        'auto_reject_FFR?': 'number.integer',
        'auto_submit_FFR?': 'number.integer',
        'second_pass_FFR?': 'number.integer',
        'second_pass_STP?': 'number.integer',
      }),
    )
    .output(SamplingModelGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
