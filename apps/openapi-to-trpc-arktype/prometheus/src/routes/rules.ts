import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RulesOutputBodySchema } from '../components'

const t = initTRPC.create()

export const rulesRouter = t.router({
  getRules: t.procedure
    .input(
      type({
        'type?': 'string',
        'rule_name[]?': 'string[]',
        'rule_group[]?': 'string[]',
        'file[]?': 'string[]',
        'match[]?': 'string[]',
        'exclude_alerts?': 'string',
        'group_limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'group_next_token?': 'string',
      }),
    )
    .output(RulesOutputBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
