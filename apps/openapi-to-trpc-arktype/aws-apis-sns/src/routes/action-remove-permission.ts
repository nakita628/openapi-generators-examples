import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionRemovePermissionRouter = t.router({
  getActionRemovePermission: t.procedure
    .input(
      type({
        TopicArn: 'string',
        Label: 'string',
        Action: "'RemovePermission'",
        Version: "'2010-03-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRemovePermission: t.procedure
    .input(type({ Action: "'RemovePermission'", Version: "'2010-03-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
