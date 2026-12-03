import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EventSchema,
  IdSchema,
  PaginationCountSchema,
  PaginationLengthSchema,
  PaginationPageSchema,
  PaginationPageTotalSchema,
} from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .output(
      type({
        'count?': PaginationCountSchema,
        'length?': PaginationLengthSchema,
        'page?': PaginationPageSchema,
        'page_total?': PaginationPageTotalSchema,
        'results?': type(EventSchema).array().describe('Event objects'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsId: t.procedure
    .input(type({ id: IdSchema }))
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
