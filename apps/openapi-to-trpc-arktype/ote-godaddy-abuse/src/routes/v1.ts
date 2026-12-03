import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AbuseTicketCreateSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1AbuseTickets: t.procedure
    .input(
      type({
        'type?':
          "'A_RECORD' | 'CHILD_ABUSE' | 'CONTENT' | 'FRAUD_WIRE' | 'IP_BLOCK' | 'MALWARE' | 'NETWORK_ABUSE' | 'PHISHING' | 'SPAM'",
        'closed?': 'boolean',
        'sourceDomainOrIp?': 'string',
        'target?': 'string',
        'createdStart?': 'string',
        'createdEnd?': 'string',
        'limit?': 'number.integer <= 100',
        'offset?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AbuseTickets: t.procedure.input(AbuseTicketCreateSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AbuseTicketsTicketId: t.procedure.input(type({ ticketId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
