import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PartyAttorneyAssociationsSchema, PartySchema } from '../components'

const t = initTRPC.create()

export const partyRouter = t.router({
  getPartyPartyId: t.procedure
    .input(
      type({
        partyId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    )
    .output(PartySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPartyPartyIdAssociatedAttorneys: t.procedure
    .input(
      type({
        partyId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
        'pageNumber?': 'number.integer',
      }),
    )
    .output(PartyAttorneyAssociationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
