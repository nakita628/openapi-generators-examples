import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const archiveRuleRouter = t.router({
  putArchiveRule: t.procedure
    .input(
      type({
        analyzerArn: type('string')
          .and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
          .describe('The Amazon resource name (ARN) of the analyzer.'),
        ruleName: type('string')
          .and(/[A-Za-z][A-Za-z0-9_.-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the rule to apply.'),
        'clientToken?': type('string').describe('A client token.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
