import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, TrunkInterfaceAssociationIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeTrunkInterfaceAssociationsRouter = t.router({
  getActionDescribeTrunkInterfaceAssociations: t.procedure
    .input(
      type({
        'AssociationId?': type(type(TrunkInterfaceAssociationIdSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'NextToken?': 'string',
        'MaxResults?': 'number.integer >= 5 & number.integer <= 255',
        Action: "'DescribeTrunkInterfaceAssociations'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeTrunkInterfaceAssociations: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeTrunkInterfaceAssociations'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
