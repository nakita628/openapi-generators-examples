import { initTRPC } from '@trpc/server'
import { adhocprofilesV1AdHocProfileServiceRouter } from './adhocprofiles-v1-ad-hoc-profile-service'

const t = initTRPC.create()

export const appRouter = t.router({
  adhocprofilesV1AdHocProfileService: adhocprofilesV1AdHocProfileServiceRouter,
})
