import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ArnSchema, ListSmartHomeAppliancesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessListSmartHomeAppliancesRouter = t.router({
  postXAmzTargetAlexaForBusinessListSmartHomeAppliances: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        RoomArn: type(ArnSchema).and(
          type('unknown').describe('The room that the appliances are associated with.'),
        ),
      }),
    )
    .output(ListSmartHomeAppliancesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
