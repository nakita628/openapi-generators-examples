import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EventSchema, EventTypeNameSchema, PaginatedMetaSchema } from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      type({
        'after?': 'string',
        'per_page?': 'number.integer <= 200',
        'order_by?': 'string',
        'event_type?': type(EventTypeNameSchema).array(),
        'filter?': 'string',
        'to?': 'string',
        'from?': 'string',
      }),
    )
    .output(type({ data: type(EventSchema).array(), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
