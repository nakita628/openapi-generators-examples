import { Elysia } from 'elysia'
import { classifier } from './modules/classifier'

export const app = new Elysia().use(classifier)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
