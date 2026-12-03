import { Elysia } from 'elysia'
import { ip } from './modules/ip'
import { ipTxt } from './modules/ipTxt'
import { timezone } from './modules/timezone'
import { timezoneTxt } from './modules/timezoneTxt'

export const app = new Elysia().use(ip).use(ipTxt).use(timezone).use(timezoneTxt)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
