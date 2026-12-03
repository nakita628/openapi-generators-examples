import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ReportSchema } from '../components'

const t = initTRPC.create()

export const reportsRouter = t.router({
  postReports: t.procedure
    .input(
      type({
        client: 'string',
        'option?':
          "'ValidatePayload' | 'CheckConnections' | 'SendImmediately' | 'SkipSend' | 'SkipInvalidItems'",
        'default?': 'string[]',
        'routeTo?': 'string[]',
      }),
    )
    .output(ReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
