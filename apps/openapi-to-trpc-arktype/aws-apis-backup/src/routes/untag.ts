import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const untagRouter = t.router({
  postUntagResourceArn: t.procedure
    .input(
      type({
        resourceArn: 'string',
        TagKeyList: type(StringSchema)
          .array()
          .describe('A list of keys to identify which key-value tags to remove from a resource.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
