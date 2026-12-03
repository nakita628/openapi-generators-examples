import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListTagsForResourceResponseSchema,
  StringSchema,
  TagResourceResponseSchema,
  UntagResourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTagsResourceArn: t.procedure
    .input(type({ resourceArn: 'string' }))
    .output(ListTagsForResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsResourceArn: t.procedure
    .input(
      type({
        resourceArn: 'string',
        tags: type({ '[string]': StringSchema }).describe(
          ' The list of tags that are added to the specified resource. ',
        ),
      }),
    )
    .output(TagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsResourceArnTagKeys: t.procedure
    .input(type({ resourceArn: 'string', tagKeys: type(StringSchema).array() }))
    .output(UntagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
