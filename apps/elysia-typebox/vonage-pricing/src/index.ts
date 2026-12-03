import { Elysia } from 'elysia'
import { getFullPricing } from './modules/getFullPricing'
import { getPrefixPricing } from './modules/getPrefixPricing'
import { getPricing } from './modules/getPricing'

export const app = new Elysia().use(getFullPricing).use(getPrefixPricing).use(getPricing)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
