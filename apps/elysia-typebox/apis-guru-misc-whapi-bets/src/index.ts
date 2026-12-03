import { Elysia } from 'elysia'
import { bet } from './modules/bet'
import { betslips } from './modules/betslips'
import { freebets } from './modules/freebets'
import { history } from './modules/history'
import { cashin } from './modules/cashin'

export const app = new Elysia().use(bet).use(betslips).use(freebets).use(history).use(cashin)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
