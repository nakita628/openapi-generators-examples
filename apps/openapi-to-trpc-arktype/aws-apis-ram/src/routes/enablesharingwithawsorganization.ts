import { initTRPC, TRPCError } from '@trpc/server'
import { EnableSharingWithAwsOrganizationResponseSchema } from '../components'

const t = initTRPC.create()

export const enablesharingwithawsorganizationRouter = t.router({
  postEnablesharingwithawsorganization: t.procedure
    .output(EnableSharingWithAwsOrganizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
