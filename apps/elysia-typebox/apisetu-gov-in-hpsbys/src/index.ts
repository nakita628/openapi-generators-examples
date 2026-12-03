import { Elysia } from 'elysia'
import { rsbyc } from './modules/rsbyc'

export const app = new Elysia().use(rsbyc)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
