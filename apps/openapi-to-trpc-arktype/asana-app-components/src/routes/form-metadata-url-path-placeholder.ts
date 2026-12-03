import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FormMetadataResponseSchema } from '../components'

const t = initTRPC.create()

export const formMetadataUrlPathPlaceholderRouter = t.router({
  getFormMetadataUrlPathPlaceholder: t.procedure
    .input(type({ workspace: 'string', task: 'string', user: 'string', expires_at: 'string' }))
    .output(FormMetadataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
