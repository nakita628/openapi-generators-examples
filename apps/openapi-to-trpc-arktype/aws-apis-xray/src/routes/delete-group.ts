import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeleteGroupResultSchema } from '../components'

const t = initTRPC.create()

export const DeleteGroupRouter = t.router({
  postDeleteGroup: t.procedure
    .input(
      type({
        'GroupName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe('The case-sensitive name of the group.'),
        'GroupARN?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 400 || ctx.mustBe('at most 400 characters'))
          .describe('The ARN of the group that was generated on creation.'),
      }),
    )
    .output(DeleteGroupResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
