import { initTRPC } from '@trpc/server'
import { backendRouter } from './backend'
import { s3BucketsRouter } from './s3-buckets'

const t = initTRPC.create()

export const appRouter = t.router({ backend: backendRouter, s3Buckets: s3BucketsRouter })
