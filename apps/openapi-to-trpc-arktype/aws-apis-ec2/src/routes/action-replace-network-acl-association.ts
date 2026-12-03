import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionReplaceNetworkAclAssociationRouter = t.router({
  getActionReplaceNetworkAclAssociation: t.procedure
    .input(
      type({
        AssociationId: 'string',
        'DryRun?': 'boolean',
        NetworkAclId: 'string',
        Action: "'ReplaceNetworkAclAssociation'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionReplaceNetworkAclAssociation: t.procedure
    .input(type({ Action: "'ReplaceNetworkAclAssociation'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
