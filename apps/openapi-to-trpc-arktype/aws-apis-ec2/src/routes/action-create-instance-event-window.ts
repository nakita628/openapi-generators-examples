import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InstanceEventWindowTimeRangeRequestSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateInstanceEventWindowRouter = t.router({
  getActionCreateInstanceEventWindow: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'Name?': 'string',
        'TimeRange?': type(InstanceEventWindowTimeRangeRequestSchema).array(),
        'CronExpression?': 'string',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        Action: "'CreateInstanceEventWindow'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateInstanceEventWindow: t.procedure
    .input(type({ Action: "'CreateInstanceEventWindow'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
