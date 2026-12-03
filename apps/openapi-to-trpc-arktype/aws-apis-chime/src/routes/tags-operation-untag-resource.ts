import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagKeySchema } from '../components'

const t = initTRPC.create()

export const tagsOperationUntagResourceRouter = t.router({
  postTagsOperationUntagResource: t.procedure
    .input(
      type({
        operation: "'untag-resource'",
        ResourceARN: type('string')
          .and(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('The resource ARN.'),
        TagKeys: type(type(TagKeySchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('The tag keys.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
