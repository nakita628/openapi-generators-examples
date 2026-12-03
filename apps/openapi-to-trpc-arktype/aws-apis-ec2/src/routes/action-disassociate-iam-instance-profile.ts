import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDisassociateIamInstanceProfileRouter = t.router({
  getActionDisassociateIamInstanceProfile: t.procedure
    .input(
      type({
        AssociationId: 'string',
        Action: "'DisassociateIamInstanceProfile'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateIamInstanceProfile: t.procedure
    .input(type({ Action: "'DisassociateIamInstanceProfile'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
