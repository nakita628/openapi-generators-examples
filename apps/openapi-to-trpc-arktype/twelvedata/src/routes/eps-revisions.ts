import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetEpsRevisions200ResponseSchema } from '../components'

const t = initTRPC.create()

export const epsRevisionsRouter = t.router({
  getEpsRevisions: t.procedure
    .input(
      type({
        'symbol?': 'string',
        'figi?': 'string',
        'isin?': 'string',
        'cusip?': 'string',
        'country?': 'string',
        'exchange?': 'string',
        'mic_code?': 'string',
      }),
    )
    .output(GetEpsRevisions200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
