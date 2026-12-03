import { Elysia } from 'elysia'
import { aiAlphaSearchMessages } from './modules/aiAlphaSearchMessages'

export const app = new Elysia().use(aiAlphaSearchMessages)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
