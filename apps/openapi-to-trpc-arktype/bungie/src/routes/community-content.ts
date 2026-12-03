import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ForumPostSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const CommunityContentRouter = t.router({
  getCommunityContentGetSortMediaFilterPage: t.procedure
    .input(
      type({
        mediaFilter: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        page: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        sort: 'number.integer',
      }),
    )
    .output(
      type({
        'Response?': ForumPostSearchResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
