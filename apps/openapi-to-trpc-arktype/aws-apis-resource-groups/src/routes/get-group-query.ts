import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetGroupQueryOutputSchema } from '../components'

const t = initTRPC.create()

export const getGroupQueryRouter = t.router({
  postGetGroupQuery: t.procedure
    .input(
      type({
        'GroupName?': type('string')
          .and(/[a-zA-Z0-9_\.-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe("Don't use this parameter. Use <code>Group</code> instead."),
        'Group?': type('string')
          .and(
            /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
          .describe('The name or the ARN of the resource group to query.'),
      }),
    )
    .output(GetGroupQueryOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
