import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MacroListSchema, MacroSchema } from '../components'

const t = initTRPC.create()

export const macrosRouter = t.router({
  getMacrosId: t.procedure
    .input(type({ id: 'string' }))
    .output(MacroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMacros: t.procedure
    .input(
      type({
        'per_page?': 'number.integer >= 1 & number.integer <= 150',
        'starting_after?': 'string',
        'updated_since?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(MacroListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
