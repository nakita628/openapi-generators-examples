import { initTRPC } from '@trpc/server'
import { webhooksJournalRouter } from './webhooks-journal'

const t = initTRPC.create()

export const appRouter = t.router({ webhooksJournal: webhooksJournalRouter })
