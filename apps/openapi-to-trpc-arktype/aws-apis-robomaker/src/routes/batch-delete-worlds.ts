import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ArnSchema, BatchDeleteWorldsResponseSchema } from '../components'

const t = initTRPC.create()

export const batchDeleteWorldsRouter = t.router({
  postBatchDeleteWorlds: t.procedure
    .input(
      type({
        worlds: type(type(ArnSchema).array())
          .and(type('1 <= unknown[] <= 100'))
          .describe('A list of Amazon Resource Names (arns) that correspond to worlds to delete.'),
      }),
    )
    .output(BatchDeleteWorldsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
