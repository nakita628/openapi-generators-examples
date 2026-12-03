import { Elysia } from 'elysia'
import { user } from './modules/user'
import { attachmentPublic } from './modules/attachmentPublic'
import { avatar } from './modules/avatar'
import { device } from './modules/device'
import { deviceServer } from './modules/deviceServer'
import { healthCheck } from './modules/healthCheck'
import { installation } from './modules/installation'
import { userCompany } from './modules/userCompany'
import { paymentServiceProviderCredential } from './modules/paymentServiceProviderCredential'
import { sandboxUserCompany } from './modules/sandboxUserCompany'
import { sandboxUserPerson } from './modules/sandboxUserPerson'
import { serverError } from './modules/serverError'
import { session } from './modules/session'
import { sessionServer } from './modules/sessionServer'
import { userPaymentServiceProvider } from './modules/userPaymentServiceProvider'
import { userPerson } from './modules/userPerson'

export const app = new Elysia()
  .use(user)
  .use(attachmentPublic)
  .use(avatar)
  .use(device)
  .use(deviceServer)
  .use(healthCheck)
  .use(installation)
  .use(userCompany)
  .use(paymentServiceProviderCredential)
  .use(sandboxUserCompany)
  .use(sandboxUserPerson)
  .use(serverError)
  .use(session)
  .use(sessionServer)
  .use(userPaymentServiceProvider)
  .use(userPerson)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
