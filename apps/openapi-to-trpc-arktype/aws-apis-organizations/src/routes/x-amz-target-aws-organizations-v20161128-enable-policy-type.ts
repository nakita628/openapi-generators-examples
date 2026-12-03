import { initTRPC, TRPCError } from '@trpc/server'
import { EnablePolicyTypeRequestSchema, EnablePolicyTypeResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128EnablePolicyTypeRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128EnablePolicyType: t.procedure
    .input(EnablePolicyTypeRequestSchema)
    .output(EnablePolicyTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
