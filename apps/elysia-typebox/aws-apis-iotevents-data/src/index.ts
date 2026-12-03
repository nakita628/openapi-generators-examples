import { Elysia } from 'elysia'
import { alarms } from './modules/alarms'
import { detectors } from './modules/detectors'
import { inputs } from './modules/inputs'

export const app = new Elysia().use(alarms).use(detectors).use(inputs)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
