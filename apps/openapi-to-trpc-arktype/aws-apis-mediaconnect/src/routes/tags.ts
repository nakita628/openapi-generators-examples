import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListTagsForResourceResponseSchema, StringSchema } from '../components'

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
          'A map from tag keys to values. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsResourceArnTagKeys: t.procedure
    .input(type({ resourceArn: 'string', tagKeys: type(StringSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
