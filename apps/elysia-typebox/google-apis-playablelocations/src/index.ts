import { Elysia } from 'elysia'
import { v3Logimpressions } from './modules/v3Logimpressions'
import { v3Logplayerreports } from './modules/v3Logplayerreports'
import { v3Sampleplayablelocations } from './modules/v3Sampleplayablelocations'

export const app = new Elysia()
  .use(v3Logimpressions)
  .use(v3Logplayerreports)
  .use(v3Sampleplayablelocations)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
