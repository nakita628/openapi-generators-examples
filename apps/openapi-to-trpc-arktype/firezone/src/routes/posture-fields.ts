import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PostureFieldListResponseSchema } from '../components'

const t = initTRPC.create()

export const postureFieldsRouter = t.router({
  getPostureFields: t.procedure
    .input(
      type({
        'provider?':
          "'firezone' | 'intune' | 'iru' | 'defender' | 'santa' | 'sentinelone' | 'sophos'",
      }),
    )
    .output(PostureFieldListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
