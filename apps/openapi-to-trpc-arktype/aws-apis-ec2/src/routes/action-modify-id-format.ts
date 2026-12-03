import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionModifyIdFormatRouter = t.router({
  getActionModifyIdFormat: t.procedure
    .input(
      type({
        Resource: 'string',
        UseLongIds: 'boolean',
        Action: "'ModifyIdFormat'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyIdFormat: t.procedure
    .input(type({ Action: "'ModifyIdFormat'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
