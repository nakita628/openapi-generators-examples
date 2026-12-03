import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EventItemSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const eventItemRouter = t.router({
  getEventItem: t.procedure
    .input(
      type({
        'category_ids?': 'string',
        'delivery_country?': 'string',
        event_ids: 'string',
        'limit?': 'string',
        'offset?': 'string',
      }),
    )
    .output(EventItemSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
