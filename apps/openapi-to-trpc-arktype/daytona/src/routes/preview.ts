import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const previewRouter = t.router({
  getPreviewSandboxIdPublic: t.procedure
    .input(type({ sandboxId: 'string' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreviewSandboxIdValidateAuthToken: t.procedure
    .input(type({ sandboxId: 'string', authToken: 'string' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreviewSandboxIdAccess: t.procedure
    .input(type({ sandboxId: 'string' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreviewSignedPreviewTokenPortSandboxId: t.procedure
    .input(type({ signedPreviewToken: 'string', port: 'number' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
