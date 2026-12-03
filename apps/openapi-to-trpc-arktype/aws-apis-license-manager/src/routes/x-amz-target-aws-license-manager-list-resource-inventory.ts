import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListResourceInventoryRequestSchema,
  ListResourceInventoryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerListResourceInventoryRouter = t.router({
  postXAmzTargetAWSLicenseManagerListResourceInventory: t.procedure
    .input(ListResourceInventoryRequestSchema)
    .output(ListResourceInventoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
