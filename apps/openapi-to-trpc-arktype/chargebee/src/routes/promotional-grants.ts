import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GrantBlockSchema, LedgerOperationSchema } from '../components'

const t = initTRPC.create()

export const promotionalGrantsRouter = t.router({
  postPromotionalGrants: t.procedure
    .output(
      type({
        ledger_operations: type(
          LedgerOperationSchema.describe('Resource object representing ledger_operation'),
        ).array(),
        grant_blocks: type(
          GrantBlockSchema.describe('Resource object representing grant_block'),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
