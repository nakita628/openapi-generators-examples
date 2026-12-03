import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeVolumeAttributeRouter = t.router({
  getActionDescribeVolumeAttribute: t.procedure
    .input(
      type({
        Attribute: "'autoEnableIO' | 'productCodes'",
        VolumeId: 'string',
        'DryRun?': 'boolean',
        Action: "'DescribeVolumeAttribute'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVolumeAttribute: t.procedure
    .input(type({ Action: "'DescribeVolumeAttribute'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
