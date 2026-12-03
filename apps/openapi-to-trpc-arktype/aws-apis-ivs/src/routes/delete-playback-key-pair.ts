import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeletePlaybackKeyPairResponseSchema } from '../components'

const t = initTRPC.create()

export const DeletePlaybackKeyPairRouter = t.router({
  postDeletePlaybackKeyPair: t.procedure
    .input(
      type({
        arn: type('string')
          .and(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:playback-key\/[a-zA-Z0-9-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('ARN of the key pair to be deleted.'),
      }),
    )
    .output(DeletePlaybackKeyPairResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
