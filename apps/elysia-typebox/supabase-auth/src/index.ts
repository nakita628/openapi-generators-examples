import { Elysia } from 'elysia'
import { token } from './modules/token'
import { logout } from './modules/logout'
import { verify } from './modules/verify'
import { authorize } from './modules/authorize'
import { signup } from './modules/signup'
import { recover } from './modules/recover'
import { resend } from './modules/resend'
import { magiclink } from './modules/magiclink'
import { otp } from './modules/otp'
import { user } from './modules/user'
import { reauthenticate } from './modules/reauthenticate'
import { factors } from './modules/factors'
import { callback } from './modules/callback'
import { sso } from './modules/sso'
import { saml } from './modules/saml'
import { invite } from './modules/invite'
import { admin } from './modules/admin'
import { oauth } from './modules/oauth'
import { health } from './modules/health'
import { settings } from './modules/settings'

export const app = new Elysia()
  .use(token)
  .use(logout)
  .use(verify)
  .use(authorize)
  .use(signup)
  .use(recover)
  .use(resend)
  .use(magiclink)
  .use(otp)
  .use(user)
  .use(reauthenticate)
  .use(factors)
  .use(callback)
  .use(sso)
  .use(saml)
  .use(invite)
  .use(admin)
  .use(oauth)
  .use(health)
  .use(settings)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
