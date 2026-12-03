import { Elysia } from 'elysia'
import { realtimeContactAnalysis } from './modules/realtimeContactAnalysis'

export const app = new Elysia().use(realtimeContactAnalysis)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
