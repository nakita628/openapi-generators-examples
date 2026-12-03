import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FileNeedsVendorSchema, VendorInvitationListSchema } from '../components'

const t = initTRPC.create()

export const invitationRouter = t.router({
  postInvitationVendors: t.procedure
    .input(type(FileNeedsVendorSchema).array())
    .output(VendorInvitationListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
