import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetInstitutionalHolders200ResponseSchema } from '../components'

const t = initTRPC.create()

export const institutionalHoldersRouter = t.router({
  getInstitutionalHolders: t.procedure
    .input(
      type({
        'symbol?': 'string',
        'figi?': 'string',
        'isin?': 'string',
        'cusip?': 'string',
        'exchange?': 'string',
        'mic_code?': 'string',
        'country?': 'string',
      }),
    )
    .output(GetInstitutionalHolders200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
