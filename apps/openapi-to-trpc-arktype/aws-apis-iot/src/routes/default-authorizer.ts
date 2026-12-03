import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ClearDefaultAuthorizerResponseSchema,
  DescribeDefaultAuthorizerResponseSchema,
  SetDefaultAuthorizerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const defaultAuthorizerRouter = t.router({
  getDefaultAuthorizer: t.procedure.output(DescribeDefaultAuthorizerResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDefaultAuthorizer: t.procedure
    .input(
      type({
        authorizerName: type('string')
          .and(/[\w=,@-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The authorizer name.'),
      }),
    )
    .output(SetDefaultAuthorizerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDefaultAuthorizer: t.procedure.output(ClearDefaultAuthorizerResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
