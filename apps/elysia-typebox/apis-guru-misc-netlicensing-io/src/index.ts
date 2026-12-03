import { Elysia } from 'elysia'
import { license } from './modules/license'
import { licensee } from './modules/licensee'
import { licensetemplate } from './modules/licensetemplate'
import { paymentmethod } from './modules/paymentmethod'
import { product } from './modules/product'
import { productmodule } from './modules/productmodule'
import { token } from './modules/token'
import { transaction } from './modules/transaction'
import { utility } from './modules/utility'

export const app = new Elysia()
  .use(license)
  .use(licensee)
  .use(licensetemplate)
  .use(paymentmethod)
  .use(product)
  .use(productmodule)
  .use(token)
  .use(transaction)
  .use(utility)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
