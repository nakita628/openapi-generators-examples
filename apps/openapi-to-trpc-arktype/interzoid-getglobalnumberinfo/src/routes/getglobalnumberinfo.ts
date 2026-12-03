import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const getglobalnumberinfoRouter = t.router({
  getGetglobalnumberinfo: t.procedure
    .input(type({ license: 'string', intlnumber: 'string' }))
    .output(
      type({
        'Code?': 'string',
        'Country?': 'string',
        'Credits?': 'string',
        'Language2?': 'string',
        'Language3?': 'string',
        'Mobile?': 'string',
        'PrimaryCity?': 'string',
        'PrimaryLanguage?': 'string',
        'Region?': 'string',
        'Wealth?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
