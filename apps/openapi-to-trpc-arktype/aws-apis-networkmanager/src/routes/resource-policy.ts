import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DeleteResourcePolicyResponseSchema,
  GetResourcePolicyResponseSchema,
  PutResourcePolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const resourcePolicyRouter = t.router({
  getResourcePolicyResourceArn: t.procedure
    .input(
      type({
        resourceArn: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1500 || ctx.mustBe('at most 1500 characters')),
      }),
    )
    .output(GetResourcePolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResourcePolicyResourceArn: t.procedure
    .input(
      type({
        resourceArn: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1500 || ctx.mustBe('at most 1500 characters')),
        PolicyDocument: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 10000000 || ctx.mustBe('at most 10000000 characters'),
          )
          .describe('The JSON resource policy document.'),
      }),
    )
    .output(PutResourcePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteResourcePolicyResourceArn: t.procedure
    .input(
      type({
        resourceArn: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1500 || ctx.mustBe('at most 1500 characters')),
      }),
    )
    .output(DeleteResourcePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
