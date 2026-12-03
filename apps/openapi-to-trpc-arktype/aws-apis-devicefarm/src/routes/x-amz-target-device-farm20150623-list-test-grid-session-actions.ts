import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeviceFarmArnSchema, ListTestGridSessionActionsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListTestGridSessionActionsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListTestGridSessionActions: t.procedure
    .input(
      type({
        'maxResult?': 'string',
        'nextToken?': 'string',
        sessionArn: type(DeviceFarmArnSchema).and(
          type('unknown').describe('The ARN of the session to retrieve.'),
        ),
      }),
    )
    .output(ListTestGridSessionActionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
