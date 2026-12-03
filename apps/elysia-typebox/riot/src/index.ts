import { Elysia } from 'elysia'
import { riot } from './modules/riot'
import { lol } from './modules/lol'
import { lor } from './modules/lor'
import { riftbound } from './modules/riftbound'
import { tft } from './modules/tft'
import { val } from './modules/val'

export const app = new Elysia().use(riot).use(lol).use(lor).use(riftbound).use(tft).use(val)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
