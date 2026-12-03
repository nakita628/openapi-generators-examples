import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MessagingProfileHighLevelMetricsSchema, PaginationMetaSchema } from '../components'

const t = initTRPC.create()

export const messagingProfileMetricsRouter = t.router({
  getMessagingProfileMetrics: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
        'id?': 'string.uuid',
        'time_frame?': "'1h' | '3h' | '24h' | '3d' | '7d' | '30d'",
      }),
    )
    .output(
      type({
        'data?': type(MessagingProfileHighLevelMetricsSchema).array(),
        'meta?': PaginationMetaSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
