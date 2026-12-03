import { initTRPC } from '@trpc/server'
import { tokenRouter } from './token'
import { clientRouter } from './client'
import { deviceAuthorizationRouter } from './device-authorization'

const t = initTRPC.create()

export const appRouter = t.router({
  token: tokenRouter,
  client: clientRouter,
  deviceAuthorization: deviceAuthorizationRouter,
})
