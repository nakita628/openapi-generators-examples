import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ActionSchema, DelegateSchema } from '../components'

const t = initTRPC.create()

export const ActionAddPermissionRouter = t.router({
  getActionAddPermission: t.procedure
    .input(
      type({
        TopicArn: 'string',
        Label: 'string',
        AWSAccountId: type(DelegateSchema).array(),
        ActionName: type(ActionSchema).array(),
        Action: "'AddPermission'",
        Version: "'2010-03-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAddPermission: t.procedure
    .input(type({ Action: "'AddPermission'", Version: "'2010-03-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
