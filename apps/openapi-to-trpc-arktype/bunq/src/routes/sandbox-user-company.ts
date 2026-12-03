import { initTRPC, TRPCError } from '@trpc/server'
import { SandboxUserCompanyCreateSchema, SandboxUserCompanySchema } from '../components'

const t = initTRPC.create()

export const sandboxUserCompanyRouter = t.router({
  postSandboxUserCompany: t.procedure
    .input(SandboxUserCompanySchema)
    .output(SandboxUserCompanyCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
