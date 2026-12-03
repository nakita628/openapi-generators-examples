import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const getzipcodeinfoRouter = t.router({
  getGetzipcodeinfo: t.procedure
    .input(type({ license: 'string', zip: 'string' }))
    .output(
      type({
        'AreaSquareMiles?': 'string',
        'City?': 'string',
        'Code?': 'string',
        'Credits?': 'string',
        'ElderlyHouseholdPercent?': 'string',
        'FarmerHouseholdPercent?': 'string',
        'IncomePercent100k?': 'string',
        'IncomePercent200k?': 'string',
        'IncomePercent50k?': 'string',
        'Latitude?': 'string',
        'Longitude?': 'string',
        'MarriedHouseholdPercent?': 'string',
        'Population?': 'string',
        'State?': 'string',
        'ZipCode?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
