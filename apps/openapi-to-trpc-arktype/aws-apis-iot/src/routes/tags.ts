import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagResourceResponseSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  postTags: t.procedure
    .input(
      type({
        resourceArn: type('string').describe('The ARN of the resource.'),
        tags: type(TagSchema).array().describe('The new or modified tags for the resource.'),
      }),
    )
    .output(TagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
