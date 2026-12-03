import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MessagingUrlDomainSchema, PaginationMetaSchema } from '../components'

const t = initTRPC.create()

export const messagingUrlDomainsRouter = t.router({
  getMessagingUrlDomains: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(
      type({ 'data?': type(MessagingUrlDomainSchema).array(), 'meta?': PaginationMetaSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
