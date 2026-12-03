import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TargetGroupAttributeSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyTargetGroupAttributesRouter = t.router({
  getActionModifyTargetGroupAttributes: t.procedure
    .input(
      type({
        TargetGroupArn: 'string',
        Attributes: type(TargetGroupAttributeSchema).array(),
        Action: "'ModifyTargetGroupAttributes'",
        Version: "'2015-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyTargetGroupAttributes: t.procedure
    .input(type({ Action: "'ModifyTargetGroupAttributes'", Version: "'2015-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
