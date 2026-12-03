import { Elysia } from 'elysia'
import { publicModule } from './modules/public'

export const app = new Elysia().use(publicModule)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
