import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CustomerTimelineSchema } from '../components'

const t = initTRPC.create()

export const customerTimelineEventsRouter = t.router({
  getCustomerTimelineEvents: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 0 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
        'filter?': 'string',
      }),
    )
    .output(type(CustomerTimelineSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
