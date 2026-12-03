import { Elysia } from 'elysia'
import { apikeys } from './modules/apikeys'
import { restapis } from './modules/restapis'
import { domainnames } from './modules/domainnames'
import { usageplans } from './modules/usageplans'
import { vpclinks } from './modules/vpclinks'
import { clientcertificates } from './modules/clientcertificates'
import { account } from './modules/account'
import { sdktypes } from './modules/sdktypes'
import { tags } from './modules/tags'
import { apikeysModeImportFormat } from './modules/apikeysModeImportFormat'
import { restapisModeImport } from './modules/restapisModeImport'

export const app = new Elysia()
  .use(apikeys)
  .use(restapis)
  .use(domainnames)
  .use(usageplans)
  .use(vpclinks)
  .use(clientcertificates)
  .use(account)
  .use(sdktypes)
  .use(tags)
  .use(apikeysModeImportFormat)
  .use(restapisModeImport)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
