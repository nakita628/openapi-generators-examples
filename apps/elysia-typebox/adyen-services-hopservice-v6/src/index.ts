import { Elysia } from 'elysia'
import { getonboardingurl } from './modules/getonboardingurl'
import { getpciquestionnaireurl } from './modules/getpciquestionnaireurl'

export const app = new Elysia().use(getonboardingurl).use(getpciquestionnaireurl)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
