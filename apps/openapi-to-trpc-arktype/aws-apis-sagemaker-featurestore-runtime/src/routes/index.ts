import { initTRPC } from '@trpc/server'
import { BatchGetRecordRouter } from './batch-get-record'
import { FeatureGroupRouter } from './feature-group'

const t = initTRPC.create()

export const appRouter = t.router({
  BatchGetRecord: BatchGetRecordRouter,
  FeatureGroup: FeatureGroupRouter,
})
