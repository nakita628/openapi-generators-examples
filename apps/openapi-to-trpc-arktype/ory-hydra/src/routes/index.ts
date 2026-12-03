import { initTRPC } from '@trpc/server'
import { wellKnownRouter } from './well-known'
import { adminRouter } from './admin'
import { credentialsRouter } from './credentials'
import { healthRouter } from './health'
import { oauth2Router } from './oauth2'
import { userinfoRouter } from './userinfo'
import { versionRouter } from './version'

const t = initTRPC.create()

export const appRouter = t.router({
  wellKnown: wellKnownRouter,
  admin: adminRouter,
  credentials: credentialsRouter,
  health: healthRouter,
  oauth2: oauth2Router,
  userinfo: userinfoRouter,
  version: versionRouter,
})
