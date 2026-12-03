import { Elysia } from 'elysia'
import { entities } from './modules/entities'
import { errorCodes } from './modules/errorCodes'

export const app = new Elysia().use(entities).use(errorCodes)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
