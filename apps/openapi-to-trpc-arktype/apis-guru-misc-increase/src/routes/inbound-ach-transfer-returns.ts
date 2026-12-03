import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateAnAchReturnParametersSchema,
  InboundAchTransferReturnListSchema,
  InboundAchTransferReturnSchema,
} from '../components'

const t = initTRPC.create()

export const inboundAchTransferReturnsRouter = t.router({
  getInboundAchTransferReturns: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('Return the page of entries after this one.'),
        'limit?': type('number.integer >= 0').describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      }),
    )
    .output(InboundAchTransferReturnListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboundAchTransferReturns: t.procedure
    .input(CreateAnAchReturnParametersSchema)
    .output(InboundAchTransferReturnSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboundAchTransferReturnsInboundAchTransferReturnId: t.procedure
    .input(
      type({
        inbound_ach_transfer_return_id: type('string').describe(
          'The identifier of the Inbound ACH Transfer Return to retrieve.',
        ),
      }),
    )
    .output(InboundAchTransferReturnSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
