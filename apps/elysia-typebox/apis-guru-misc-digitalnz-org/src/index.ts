import { Elysia } from 'elysia'
import { recordsFormat } from './modules/recordsFormat'
import { records } from './modules/records'

export const app = new Elysia().use(recordsFormat).use(records)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
