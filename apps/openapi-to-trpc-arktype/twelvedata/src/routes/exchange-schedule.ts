import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetExchangeSchedule200ResponseSchema } from '../components'

const t = initTRPC.create()

export const exchangeScheduleRouter = t.router({
  getExchangeSchedule: t.procedure
    .input(
      type({
        'mic_name?': 'string',
        'mic_code?': 'string',
        'country?': 'string',
        'date?': 'string',
      }),
    )
    .output(GetExchangeSchedule200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
