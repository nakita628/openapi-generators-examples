import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccountDetailsSchema, AccountDetailsUpdateSchema, MetaSchema } from '../components'

const t = initTRPC.create()

export const accountRouter = t.router({
  getAccount: t.procedure
    .output(type({ data: AccountDetailsSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccount: t.procedure
    .input(AccountDetailsUpdateSchema)
    .output(type({ data: AccountDetailsSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
