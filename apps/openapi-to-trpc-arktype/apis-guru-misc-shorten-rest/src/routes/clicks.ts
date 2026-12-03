import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ClickModelPgSchema, ClicksFilterModelSchema, GetClicksModelSchema } from '../components'

const t = initTRPC.create()

export const clicksRouter = t.router({
  getClicks: t.procedure
    .input(
      type({ 'continueFrom?': 'string', 'limit?': 'number.integer >= 1 & number.integer <= 1000' }),
    )
    .output(GetClicksModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClicksPg: t.procedure
    .input(ClicksFilterModelSchema)
    .output(ClickModelPgSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
