import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const tagsOperationTagResourceRouter = t.router({
  postTagsOperationTagResource: t.procedure
    .input(
      type({
        operation: "'tag-resource'",
        ResourceARN: type('string')
          .and(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('The resource ARN.'),
        Tags: type(type(TagSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('The tag key-value pairs.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
