import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionListAttachedRolePoliciesRouter = t.router({
  getActionListAttachedRolePolicies: t.procedure
    .input(
      type({
        RoleName: type('string')
          .and(/[\w+=,.@-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'PathPrefix?': type('string')
          .and(/((\/[A-Za-z0-9\.,\+@=_-]+)*)\//)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        'Marker?': type('string')
          .and(/[\u0020-\u00FF]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
        'MaxItems?': 'number.integer >= 1 & number.integer <= 1000',
        Action: "'ListAttachedRolePolicies'",
        Version: "'2010-05-08'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListAttachedRolePolicies: t.procedure
    .input(
      type({
        'MaxItems?': 'string',
        'Marker?': 'string',
        Action: "'ListAttachedRolePolicies'",
        Version: "'2010-05-08'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
