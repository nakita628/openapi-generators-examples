import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionReplaceRouteTableAssociationRouter = t.router({
  getActionReplaceRouteTableAssociation: t.procedure
    .input(
      type({
        AssociationId: 'string',
        'DryRun?': 'boolean',
        RouteTableId: 'string',
        Action: "'ReplaceRouteTableAssociation'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionReplaceRouteTableAssociation: t.procedure
    .input(type({ Action: "'ReplaceRouteTableAssociation'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
