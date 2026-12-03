import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetTopicsResponseSchema, NotificationSeveritySchema } from '../components'

const t = initTRPC.create()

export const topicsRouter = t.router({
  getTopics: t.procedure
    .input(
      type({
        'search?': 'string',
        'read?': "'true' | 'false'",
        'saved?': "'true' | 'false'",
        'createdAfter?': 'string',
        'minimumSeverity?': NotificationSeveritySchema,
      }),
    )
    .output(GetTopicsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
