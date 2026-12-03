import { initTRPC } from '@trpc/server'
import { createTestCardRangesRouter } from './create-test-card-ranges'

const t = initTRPC.create()

export const appRouter = t.router({ createTestCardRanges: createTestCardRangesRouter })
