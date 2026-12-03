import { Elysia } from 'elysia'
import { dealSplits } from './modules/dealSplits'

export const app = new Elysia().use(dealSplits)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
