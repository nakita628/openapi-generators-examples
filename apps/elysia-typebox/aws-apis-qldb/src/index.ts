import { Elysia } from 'elysia'
import { ledgers } from './modules/ledgers'
import { journalS3Exports } from './modules/journalS3Exports'
import { tags } from './modules/tags'

export const app = new Elysia().use(ledgers).use(journalS3Exports).use(tags)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
