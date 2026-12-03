import { Elysia } from 'elysia'
import { alternative } from './modules/alternative'
import { gsi } from './modules/gsi'
import { metering } from './modules/metering'
import { quittung } from './modules/quittung'
import { stromkonto } from './modules/stromkonto'
import { tariff } from './modules/tariff'
import { wim } from './modules/wim'

export const app = new Elysia()
  .use(alternative)
  .use(gsi)
  .use(metering)
  .use(quittung)
  .use(stromkonto)
  .use(tariff)
  .use(wim)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
