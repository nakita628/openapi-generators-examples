import { Elysia } from 'elysia'
import { discovery } from './modules/discovery'
import { documentSubmissions } from './modules/documentSubmissions'
import { invoiceSubmissions } from './modules/invoiceSubmissions'
import { legalEntities } from './modules/legalEntities'
import { purchaseInvoices } from './modules/purchaseInvoices'
import { receivedDocuments } from './modules/receivedDocuments'
import { webhookInstances } from './modules/webhookInstances'

export const app = new Elysia()
  .use(discovery)
  .use(documentSubmissions)
  .use(invoiceSubmissions)
  .use(legalEntities)
  .use(purchaseInvoices)
  .use(receivedDocuments)
  .use(webhookInstances)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
