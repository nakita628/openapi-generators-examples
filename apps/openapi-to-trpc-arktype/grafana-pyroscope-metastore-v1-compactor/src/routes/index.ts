import { initTRPC } from '@trpc/server'
import { metastoreV1CompactionServiceRouter } from './metastore-v1-compaction-service'

const t = initTRPC.create()

export const appRouter = t.router({
  metastoreV1CompactionService: metastoreV1CompactionServiceRouter,
})
