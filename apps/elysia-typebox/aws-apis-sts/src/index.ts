import { Elysia } from 'elysia'
import { actionAssumerole } from './modules/actionAssumerole'
import { actionAssumerolewithsaml } from './modules/actionAssumerolewithsaml'
import { actionAssumerolewithwebidentity } from './modules/actionAssumerolewithwebidentity'
import { actionDecodeauthorizationmessage } from './modules/actionDecodeauthorizationmessage'
import { actionGetaccesskeyinfo } from './modules/actionGetaccesskeyinfo'
import { actionGetcalleridentity } from './modules/actionGetcalleridentity'
import { actionGetfederationtoken } from './modules/actionGetfederationtoken'
import { actionGetsessiontoken } from './modules/actionGetsessiontoken'

export const app = new Elysia()
  .use(actionAssumerole)
  .use(actionAssumerolewithsaml)
  .use(actionAssumerolewithwebidentity)
  .use(actionDecodeauthorizationmessage)
  .use(actionGetaccesskeyinfo)
  .use(actionGetcalleridentity)
  .use(actionGetfederationtoken)
  .use(actionGetsessiontoken)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
