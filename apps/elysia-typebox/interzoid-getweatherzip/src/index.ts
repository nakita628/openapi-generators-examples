import { Elysia } from 'elysia'
import { getweatherzipcode } from './modules/getweatherzipcode'

export const app = new Elysia().use(getweatherzipcode)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
