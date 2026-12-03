import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListAssociatedGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const resourceRouter = t.router({
  postResourceResourceArnGroups: t.procedure
    .input(
      type({
        resourceArn: type('string')
          .and(
            /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:canary:[0-9a-z_\-]{1,21}/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListAssociatedGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
