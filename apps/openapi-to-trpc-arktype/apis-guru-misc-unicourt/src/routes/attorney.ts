import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AttorneySchema, PartyAttorneyAssociationsSchema } from '../components'

const t = initTRPC.create()

export const attorneyRouter = t.router({
  getAttorneyAttorneyId: t.procedure
    .input(
      type({
        attorneyId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    )
    .output(AttorneySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAttorneyAttorneyIdAssociatedParties: t.procedure
    .input(
      type({
        attorneyId: type('string').narrow(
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
