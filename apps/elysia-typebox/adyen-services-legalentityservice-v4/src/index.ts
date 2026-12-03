import { Elysia } from 'elysia'
import { businesslines } from './modules/businesslines'
import { documents } from './modules/documents'
import { legalentities } from './modules/legalentities'
import { themes } from './modules/themes'
import { transferinstruments } from './modules/transferinstruments'

export const app = new Elysia()
  .use(businesslines)
  .use(documents)
  .use(legalentities)
  .use(themes)
  .use(transferinstruments)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
