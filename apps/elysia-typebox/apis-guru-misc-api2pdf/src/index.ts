import { Elysia } from 'elysia'
import { chrome } from './modules/chrome'
import { libreoffice } from './modules/libreoffice'
import { merge } from './modules/merge'
import { wkhtmltopdf } from './modules/wkhtmltopdf'
import { zebra } from './modules/zebra'

export const app = new Elysia().use(chrome).use(libreoffice).use(merge).use(wkhtmltopdf).use(zebra)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
