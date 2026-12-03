import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListTagsForResourceResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTagsResourceArn: t.procedure
    .input(type({ ResourceArn: 'string' }))
    .output(ListTagsForResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsResourceArn: t.procedure
    .input(
      type({
        ResourceArn: 'string',
        tags: type({ '[string]': StringSchema }).describe(
          'A label that consists of a customer-defined key and an optional value.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsResourceArnTagKeys: t.procedure
    .input(type({ ResourceArn: 'string', tagKeys: type(StringSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
