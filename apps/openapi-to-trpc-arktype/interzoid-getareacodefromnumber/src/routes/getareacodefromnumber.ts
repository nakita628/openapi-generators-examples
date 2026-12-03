import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const getareacodefromnumberRouter = t.router({
  getGetareacodefromnumber: t.procedure
    .input(type({ license: 'string', number: 'string' }))
    .output(
      type({
        'Abbreviation?': 'string',
        'AreaCode?': 'string',
        'Code?': 'string',
        'Credits?': 'string',
        'Locale?': 'string',
        'PrimaryCity?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
