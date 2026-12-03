import { Elysia } from 'elysia'
import { attachmentPublic } from './modules/attachmentPublic'
import { avatar } from './modules/avatar'
import { device } from './modules/device'
import { deviceServer } from './modules/deviceServer'
import { installation } from './modules/installation'
import { paymentServiceProviderCredential } from './modules/paymentServiceProviderCredential'
import { placeLookup } from './modules/placeLookup'
import { sandboxUserCompany } from './modules/sandboxUserCompany'
import { sandboxUserPerson } from './modules/sandboxUserPerson'
import { serverError } from './modules/serverError'
import { sessionServer } from './modules/sessionServer'
import { session } from './modules/session'
import { user } from './modules/user'
import { userCompany } from './modules/userCompany'
import { userPaymentServiceProvider } from './modules/userPaymentServiceProvider'
import { userPerson } from './modules/userPerson'

export const app = new Elysia()
  .use(attachmentPublic)
  .use(avatar)
  .use(device)
  .use(deviceServer)
  .use(installation)
  .use(paymentServiceProviderCredential)
  .use(placeLookup)
  .use(sandboxUserCompany)
  .use(sandboxUserPerson)
  .use(serverError)
  .use(sessionServer)
  .use(session)
  .use(user)
  .use(userCompany)
  .use(userPaymentServiceProvider)
  .use(userPerson)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
