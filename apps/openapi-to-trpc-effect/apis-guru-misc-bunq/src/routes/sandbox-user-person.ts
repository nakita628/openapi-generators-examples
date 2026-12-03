import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SandboxUserPersonCreateSchema, SandboxUserPersonSchema } from '../components'

const t = initTRPC.create()

export const sandboxUserPersonRouter = t.router({
  postSandboxUserPerson: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxUserPersonSchema))
    .output(Schema.toStandardSchemaV1(SandboxUserPersonCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
