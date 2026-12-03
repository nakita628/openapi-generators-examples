import { Elysia } from 'elysia'
import { storegatewayV1Storegatewayservice } from './modules/storegatewayV1Storegatewayservice'

export const app = new Elysia().use(storegatewayV1Storegatewayservice)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
