import { initTRPC } from '@trpc/server'
import { issueTrackingRouter } from './issue-tracking'

const t = initTRPC.create()

export const appRouter = t.router({ issueTracking: issueTrackingRouter })
