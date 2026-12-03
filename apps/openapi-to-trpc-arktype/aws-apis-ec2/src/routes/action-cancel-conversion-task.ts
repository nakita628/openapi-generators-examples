import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionCancelConversionTaskRouter = t.router({
  getActionCancelConversionTask: t.procedure
    .input(
      type({
        ConversionTaskId: 'string',
        'DryRun?': 'boolean',
        'ReasonMessage?': 'string',
        Action: "'CancelConversionTask'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCancelConversionTask: t.procedure
    .input(type({ Action: "'CancelConversionTask'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
