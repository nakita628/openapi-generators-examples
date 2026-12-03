import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ObjsChannelSchema } from '../components'

const t = initTRPC.create()

export const adminConversationsSearchRouter = t.router({
  getAdminConversationsSearch: t.procedure
    .input(
      type({
        'team_ids?': 'string',
        'query?': 'string',
        'limit?': 'number.integer',
        'cursor?': 'string',
        'search_channel_types?': 'string',
        'sort?': 'string',
        'sort_dir?': 'string',
      }),
    )
    .output(
      type({
        channels: type(ObjsChannelSchema).array(),
        next_cursor: 'string',
        '+': 'reject',
      }).describe('Schema for successful response of admin.conversations.search'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
