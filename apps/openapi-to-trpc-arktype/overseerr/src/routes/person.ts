import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CreditCastSchema, CreditCrewSchema, PersonDetailsSchema } from '../components'

const t = initTRPC.create()

export const personRouter = t.router({
  getPersonPersonId: t.procedure
    .input(type({ personId: 'number', 'language?': 'string' }))
    .output(PersonDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPersonPersonIdCombinedCredits: t.procedure
    .input(type({ personId: 'number', 'language?': 'string' }))
    .output(
      type({
        'cast?': type(CreditCastSchema).array(),
        'crew?': type(CreditCrewSchema).array(),
        'id?': 'number',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
