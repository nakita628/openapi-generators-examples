import { Elysia } from 'elysia'
import { root } from './modules/root'
import { clean } from './modules/clean'
import { getfindings } from './modules/getfindings'
import { info } from './modules/info'
import { liveness } from './modules/liveness'
import { readiness } from './modules/readiness'
import { reloadconfig } from './modules/reloadconfig'
import { startscan } from './modules/startscan'
import { status } from './modules/status'
import { stop } from './modules/stop'
import { stopscans } from './modules/stopscans'
import { test } from './modules/test'

export const app = new Elysia()
  .use(root)
  .use(clean)
  .use(getfindings)
  .use(info)
  .use(liveness)
  .use(readiness)
  .use(reloadconfig)
  .use(startscan)
  .use(status)
  .use(stop)
  .use(stopscans)
  .use(test)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
