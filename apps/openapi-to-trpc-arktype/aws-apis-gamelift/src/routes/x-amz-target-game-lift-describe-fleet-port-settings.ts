import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeFleetPortSettingsInputSchema,
  DescribeFleetPortSettingsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeFleetPortSettingsRouter = t.router({
  postXAmzTargetGameLiftDescribeFleetPortSettings: t.procedure
    .input(DescribeFleetPortSettingsInputSchema)
    .output(DescribeFleetPortSettingsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
