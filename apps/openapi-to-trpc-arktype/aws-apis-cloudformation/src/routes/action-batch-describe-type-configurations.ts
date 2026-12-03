import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TypeConfigurationIdentifierSchema } from '../components'

const t = initTRPC.create()

export const ActionBatchDescribeTypeConfigurationsRouter = t.router({
  getActionBatchDescribeTypeConfigurations: t.procedure
    .input(
      type({
        TypeConfigurationIdentifiers: type(type(TypeConfigurationIdentifierSchema).array()).and(
          type('unknown[] >= 1'),
        ),
        Action: "'BatchDescribeTypeConfigurations'",
        Version: "'2010-05-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionBatchDescribeTypeConfigurations: t.procedure
    .input(type({ Action: "'BatchDescribeTypeConfigurations'", Version: "'2010-05-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
