import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SandboxRequestSchema, SandboxSchema } from '../components'

const t = initTRPC.create()

export const sandboxRouter = t.router({
  putSandbox: t.procedure.input(SandboxSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSandbox: t.procedure
    .input(SandboxRequestSchema)
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxId: t.procedure
    .input(type({ sandboxId: type('string | null').describe('Sandbox Id') }))
    .output(SandboxSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSandboxSandboxId: t.procedure
    .input(type({ sandboxId: type('string | null').describe('Sandbox Id') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
