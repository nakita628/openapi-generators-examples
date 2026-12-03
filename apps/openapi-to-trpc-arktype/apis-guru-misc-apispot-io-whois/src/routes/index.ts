import { initTRPC } from '@trpc/server'
import { batchRouter } from './batch'
import { dbRouter } from './db'
import { domainsRouter } from './domains'

const t = initTRPC.create()

export const appRouter = t.router({ batch: batchRouter, db: dbRouter, domains: domainsRouter })
