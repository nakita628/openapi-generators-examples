import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StopScreenshotSuccessSchema } from '../components'

const t = initTRPC.create()

export const stopRouter = t.router({
  putStopTestId: t.procedure
    .input(type({ test_id: 'string' }))
    .output(StopScreenshotSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
