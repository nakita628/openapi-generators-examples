import { initTRPC, TRPCError } from '@trpc/server'
import { FolderSchema } from '../components'

const t = initTRPC.create()

export const InboxRouter = t.router({
  getInbox: t.procedure.output(FolderSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
