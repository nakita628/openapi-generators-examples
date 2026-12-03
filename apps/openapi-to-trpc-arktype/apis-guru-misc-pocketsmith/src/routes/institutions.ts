import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccountSchema, InstitutionSchema } from '../components'

const t = initTRPC.create()

export const institutionsRouter = t.router({
  getInstitutionsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(InstitutionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstitutionsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'currency_code?': type('string').describe('A new currency code for the institution.'),
        'title?': type('string').describe('A new title for the institution.'),
      }),
    )
    .output(InstitutionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstitutionsId: t.procedure
    .input(type({ id: 'number.integer', 'merge_into_institution_id?': 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstitutionsIdAccounts: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(AccountSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
