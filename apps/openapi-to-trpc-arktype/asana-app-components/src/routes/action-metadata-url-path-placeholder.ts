import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FormMetadataResponseSchema } from '../components'

const t = initTRPC.create()

export const actionMetadataUrlPathPlaceholderRouter = t.router({
  getActionMetadataUrlPathPlaceholder: t.procedure
    .input(
      type({
        'action?': 'string',
        action_type: 'string',
        project: 'string',
        workspace: 'string',
        user: 'string',
        expires_at: 'string',
      }),
    )
    .output(FormMetadataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
