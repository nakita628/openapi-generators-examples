import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  InboundWireDrawdownRequestListSchema,
  InboundWireDrawdownRequestSchema,
} from '../components'

const t = initTRPC.create()

export const inboundWireDrawdownRequestsRouter = t.router({
  getInboundWireDrawdownRequests: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('Return the page of entries after this one.'),
        'limit?': type('number.integer >= 0').describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      }),
    )
    .output(InboundWireDrawdownRequestListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboundWireDrawdownRequestsInboundWireDrawdownRequestId: t.procedure
    .input(
      type({
        inbound_wire_drawdown_request_id: type('string').describe(
          'The identifier of the Inbound Wire Drawdown Request to retrieve.',
        ),
      }),
    )
    .output(InboundWireDrawdownRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
