import { Elysia } from 'elysia'
import { dataStudio } from './modules/dataStudio'

export const app = new Elysia().use(dataStudio)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
