import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BuyMuseumTicketsSchema, MuseumTicketsConfirmationSchema } from '../components'

const t = initTRPC.create()

export const ticketsRouter = t.router({
  postTickets: t.procedure
    .input(BuyMuseumTicketsSchema)
    .output(MuseumTicketsConfirmationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTicketsTicketIdQr: t.procedure.input(type({ ticketId: 'string.uuid' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
