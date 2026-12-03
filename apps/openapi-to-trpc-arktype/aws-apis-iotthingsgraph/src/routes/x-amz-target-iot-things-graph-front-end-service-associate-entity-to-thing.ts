import { initTRPC, TRPCError } from '@trpc/server'
import {
  AssociateEntityToThingRequestSchema,
  AssociateEntityToThingResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceAssociateEntityToThingRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceAssociateEntityToThing: t.procedure
    .input(AssociateEntityToThingRequestSchema)
    .output(AssociateEntityToThingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
