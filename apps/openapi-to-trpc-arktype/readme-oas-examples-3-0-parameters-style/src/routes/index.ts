import { initTRPC } from '@trpc/server'
import { cookiesRouter } from './cookies'
import { cookiesFormNonExplodedRouter } from './cookies-form-non-exploded'
import { cookiesFormExplodedRouter } from './cookies-form-exploded'
import { anythingRouter } from './anything'

const t = initTRPC.create()

export const appRouter = t.router({
  cookies: cookiesRouter,
  cookiesFormNonExploded: cookiesFormNonExplodedRouter,
  cookiesFormExploded: cookiesFormExplodedRouter,
  anything: anythingRouter,
})
