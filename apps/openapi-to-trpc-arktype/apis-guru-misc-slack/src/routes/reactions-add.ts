import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const reactionsAddRouter = t.router({
  postReactionsAdd: t.procedure
    .output(
      type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
        'Schema for successful response from reactions.add method',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
