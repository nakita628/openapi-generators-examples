import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetIpoCalendar200ResponseValueInnerSchema } from '../components'

const t = initTRPC.create()

export const ipoCalendarRouter = t.router({
  getIpoCalendar: t.procedure
    .input(
      type({
        'exchange?': 'string',
        'mic_code?': 'string',
        'country?': 'string',
        'start_date?': 'string',
        'end_date?': 'string',
      }),
    )
    .output(type({ '[string]': type(GetIpoCalendar200ResponseValueInnerSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
