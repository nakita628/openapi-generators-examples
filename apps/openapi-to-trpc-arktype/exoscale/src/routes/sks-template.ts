import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const sksTemplateRouter = t.router({
  getSksTemplateKubeVersionVariant: t.procedure
    .input(type({ 'kube-version': 'string', variant: "'standard' | 'nvidia'" }))
    .output(type({ 'active-template?': 'string.uuid' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
