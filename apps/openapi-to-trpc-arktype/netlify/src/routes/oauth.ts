import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccessTokenSchema, TicketSchema } from '../components'

const t = initTRPC.create()

export const oauthRouter = t.router({
  postOauthTickets: t.procedure
    .input(type({ client_id: 'string', 'message?': 'string' }))
    .output(TicketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthTicketsTicketId: t.procedure
    .input(type({ ticket_id: 'string' }))
    .output(TicketSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthTicketsTicketIdExchange: t.procedure
    .input(type({ ticket_id: 'string' }))
    .output(AccessTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
