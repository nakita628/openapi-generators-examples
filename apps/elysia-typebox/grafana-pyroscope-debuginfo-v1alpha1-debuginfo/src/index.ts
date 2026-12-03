import { Elysia } from 'elysia'
import { debuginfoV1alpha1Debuginfoservice } from './modules/debuginfoV1alpha1Debuginfoservice'

export const app = new Elysia().use(debuginfoV1alpha1Debuginfoservice)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
