import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SandboxUserCompanyCreateSchema, SandboxUserCompanySchema } from '../components'

const t = initTRPC.create()

export const sandboxUserCompanyRouter = t.router({
  postSandboxUserCompany: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxUserCompanySchema))
    .output(Schema.toStandardSchemaV1(SandboxUserCompanyCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
