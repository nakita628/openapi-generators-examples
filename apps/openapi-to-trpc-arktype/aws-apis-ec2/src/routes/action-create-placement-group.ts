import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreatePlacementGroupRouter = t.router({
  getActionCreatePlacementGroup: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'GroupName?': 'string',
        'Strategy?': "'cluster' | 'spread' | 'partition'",
        'PartitionCount?': 'number.integer',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'SpreadLevel?': "'host' | 'rack'",
        Action: "'CreatePlacementGroup'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreatePlacementGroup: t.procedure
    .input(type({ Action: "'CreatePlacementGroup'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
