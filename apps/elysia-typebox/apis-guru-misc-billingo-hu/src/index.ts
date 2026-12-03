import { Elysia } from 'elysia'
import { bankAccounts } from './modules/bankAccounts'
import { currencies } from './modules/currencies'
import { documentBlocks } from './modules/documentBlocks'
import { documents } from './modules/documents'
import { organization } from './modules/organization'
import { partners } from './modules/partners'
import { products } from './modules/products'
import { utils } from './modules/utils'

export const app = new Elysia()
  .use(bankAccounts)
  .use(currencies)
  .use(documentBlocks)
  .use(documents)
  .use(organization)
  .use(partners)
  .use(products)
  .use(utils)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
