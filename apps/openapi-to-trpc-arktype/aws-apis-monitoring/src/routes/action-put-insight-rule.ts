import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionPutInsightRuleRouter = t.router({
  getActionPutInsightRule: t.procedure
    .input(
      type({
        RuleName: type('string')
          .and(/[\x20-\x7E]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'RuleState?': type('string')
          .and(/[\x20-\x7E]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        RuleDefinition: type('string')
          .and(/[\x00-\x7F]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters')),
        'Tags?': type(TagSchema).array(),
        Action: "'PutInsightRule'",
        Version: "'2010-08-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutInsightRule: t.procedure
    .input(type({ Action: "'PutInsightRule'", Version: "'2010-08-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
