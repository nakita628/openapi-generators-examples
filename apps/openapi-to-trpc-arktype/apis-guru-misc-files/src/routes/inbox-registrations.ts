import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InboxRegistrationEntitySchema } from '../components'

const t = initTRPC.create()

export const inboxRegistrationsRouter = t.router({
  getInboxRegistrations: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'folder_behavior_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(InboxRegistrationEntitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
