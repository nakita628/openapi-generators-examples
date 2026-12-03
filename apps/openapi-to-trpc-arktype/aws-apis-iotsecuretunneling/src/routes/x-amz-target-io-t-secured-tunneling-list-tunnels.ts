import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListTunnelsResponseSchema, ThingNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIoTSecuredTunnelingListTunnelsRouter = t.router({
  postXAmzTargetIoTSecuredTunnelingListTunnels: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'thingName?': type(ThingNameSchema).and(
          type('unknown').describe(
            'The name of the IoT thing associated with the destination device.',
          ),
        ),
      }),
    )
    .output(ListTunnelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
