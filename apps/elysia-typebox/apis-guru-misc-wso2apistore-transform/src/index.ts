import { Elysia } from 'elysia'
import { jsontoxml } from './modules/jsontoxml'
import { xmltojson } from './modules/xmltojson'

export const app = new Elysia().use(jsontoxml).use(xmltojson)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
