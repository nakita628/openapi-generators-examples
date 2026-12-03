import { Elysia } from 'elysia'
import { passports } from './modules/passports'
import { images } from './modules/images'

export const app = new Elysia().use(passports).use(images)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
