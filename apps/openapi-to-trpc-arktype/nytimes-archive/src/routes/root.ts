import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DocSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getYearMonthJson: t.procedure
    .input(
      type({
        year: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1851 & number.integer <= 2030',
        month:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 12',
      }),
    )
    .output(
      type({
        'response?': type({
          'docs?': type(DocSchema).array(),
          'meta?': type({
            'hits?': 'number.integer',
            'offset?': 'number.integer',
            'time?': 'number.integer',
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
