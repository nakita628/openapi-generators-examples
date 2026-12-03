import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const getweatherRouter = t.router({
  getGetweather: t.procedure
    .input(type({ license: 'string', city: 'string', state: 'string' }))
    .output(
      type({
        'City?': 'string',
        'Code?': 'string',
        'Credits?': 'string',
        'RelativeHumidity?': 'string',
        'State?': 'string',
        'TempC?': 'string',
        'TempF?': 'string',
        'VisibilityMiles?': 'string',
        'Weather?': 'string',
        'WindDir?': 'string',
        'WindMPH?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
