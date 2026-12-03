import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagKeySchema, UntagResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const untagRouter = t.router({
  postUntag: t.procedure
    .input(
      type({
        resourceArn: type('string').describe('The ARN of the resource.'),
        tagKeys: type(TagKeySchema)
          .array()
          .describe('A list of the keys of the tags to be removed from the resource.'),
      }),
    )
    .output(UntagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
