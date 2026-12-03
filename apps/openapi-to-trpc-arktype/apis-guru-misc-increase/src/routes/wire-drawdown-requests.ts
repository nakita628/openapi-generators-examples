import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateAWireDrawdownRequestParametersSchema,
  WireDrawdownRequestListSchema,
  WireDrawdownRequestSchema,
} from '../components'

const t = initTRPC.create()

export const wireDrawdownRequestsRouter = t.router({
  getWireDrawdownRequests: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('Return the page of entries after this one.'),
        'limit?': type('number.integer >= 0').describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      }),
    )
    .output(WireDrawdownRequestListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWireDrawdownRequests: t.procedure
    .input(CreateAWireDrawdownRequestParametersSchema)
    .output(WireDrawdownRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWireDrawdownRequestsWireDrawdownRequestId: t.procedure
    .input(
      type({
        wire_drawdown_request_id: type('string').describe(
          'The identifier of the Wire Drawdown Request to retrieve.',
        ),
      }),
    )
    .output(WireDrawdownRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
