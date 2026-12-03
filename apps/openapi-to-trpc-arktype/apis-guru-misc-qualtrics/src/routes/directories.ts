import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const directoriesRouter = t.router({
  postDirectoriesDirectoryIdMailinglistsMailingListIdContacts: t.procedure
    .input(
      type({
        DirectoryId: 'string',
        MailingListId: 'string',
        'email?': 'string',
        'firstName?': 'string',
        'lastName?': 'string',
        'unsubscribed?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
