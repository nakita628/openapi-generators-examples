import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InboxUploadEntitySchema } from '../components'

const t = initTRPC.create()

export const inboxUploadsRouter = t.router({
  getInboxUploads: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_by?': type({}),
        'filter?': type({}),
        'filter_gt?': type({}),
        'filter_gteq?': type({}),
        'filter_like?': type({}),
        'filter_lt?': type({}),
        'filter_lteq?': type({}),
        'inbox_registration_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'inbox_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(InboxUploadEntitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
