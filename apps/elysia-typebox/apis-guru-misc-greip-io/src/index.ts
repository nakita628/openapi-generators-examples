import { Elysia } from 'elysia'
import { bulklookup } from './modules/bulklookup'
import { country } from './modules/country'
import { geoip } from './modules/geoip'
import { iplookup } from './modules/iplookup'
import { badwords } from './modules/badwords'

export const app = new Elysia().use(bulklookup).use(country).use(geoip).use(iplookup).use(badwords)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
