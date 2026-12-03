import { Elysia } from 'elysia'
import { assets } from './modules/assets'
import { factors } from './modules/factors'
import { portfolio } from './modules/portfolio'

export const app = new Elysia().use(assets).use(factors).use(portfolio)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
