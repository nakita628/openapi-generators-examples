import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const getweatherzipcodeRouter = t.router({
  getGetweatherzipcode: t.procedure
    .input(type({ license: 'string', zip: 'string' }))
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
