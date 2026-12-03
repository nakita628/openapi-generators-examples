import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ActivitiesSchema } from '../components'

const t = initTRPC.create()

export const historyRouter = t.router({
  getHistory: t.procedure
    .input(
      type({
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ActivitiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
