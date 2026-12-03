import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CallEventSchema, PaginationMetaSchema } from '../components'

const t = initTRPC.create()

export const callEventsRouter = t.router({
  getCallEvents: t.procedure
    .input(
      type({
        'filter[call_leg_id]?': 'string.uuid',
        'filter[call_session_id]?': 'string.uuid',
        'filter[status]?': "'delivered' | 'failed'",
        'filter[type]?': "'command' | 'webhook'",
        'filter[event_timestamp][gt]?': 'string',
        'filter[event_timestamp][gte]?': 'string',
        'filter[event_timestamp][lt]?': 'string',
        'filter[event_timestamp][lte]?': 'string',
        'filter[event_timestamp][eq]?': 'string',
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(type({ 'data?': type(CallEventSchema).array(), 'meta?': PaginationMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
