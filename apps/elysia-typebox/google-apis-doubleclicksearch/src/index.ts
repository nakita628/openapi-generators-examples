import { Elysia } from 'elysia'
import { doubleclicksearch } from './modules/doubleclicksearch'

export const app = new Elysia().use(doubleclicksearch)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
