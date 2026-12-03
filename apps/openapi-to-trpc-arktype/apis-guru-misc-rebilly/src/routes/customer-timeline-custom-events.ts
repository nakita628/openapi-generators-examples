import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CustomerTimelineCustomEventSchema } from '../components'

const t = initTRPC.create()

export const customerTimelineCustomEventsRouter = t.router({
  getCustomerTimelineCustomEvents: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 0 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
        'filter?': 'string',
      }),
    )
    .output(type(CustomerTimelineCustomEventSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomerTimelineCustomEvents: t.procedure
    .input(CustomerTimelineCustomEventSchema)
    .output(CustomerTimelineCustomEventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomerTimelineCustomEventsId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(CustomerTimelineCustomEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
