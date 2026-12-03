import { initTRPC } from '@trpc/server'
import { requestSubjectErasureRouter } from './request-subject-erasure'

const t = initTRPC.create()

export const appRouter = t.router({ requestSubjectErasure: requestSubjectErasureRouter })
