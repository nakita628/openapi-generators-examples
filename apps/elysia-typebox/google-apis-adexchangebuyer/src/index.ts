import { Elysia } from 'elysia'
import { accounts } from './modules/accounts'
import { billinginfo } from './modules/billinginfo'
import { creatives } from './modules/creatives'
import { performancereport } from './modules/performancereport'
import { pretargetingconfigs } from './modules/pretargetingconfigs'
import { privateauction } from './modules/privateauction'
import { products } from './modules/products'
import { proposals } from './modules/proposals'
import { publisher } from './modules/publisher'

export const app = new Elysia()
  .use(accounts)
  .use(billinginfo)
  .use(creatives)
  .use(performancereport)
  .use(pretargetingconfigs)
  .use(privateauction)
  .use(products)
  .use(proposals)
  .use(publisher)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
