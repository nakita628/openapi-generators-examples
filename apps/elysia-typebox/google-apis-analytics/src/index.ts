import { Elysia } from 'elysia'
import { data } from './modules/data'
import { management } from './modules/management'
import { metadata } from './modules/metadata'
import { provisioning } from './modules/provisioning'
import { userdeletion } from './modules/userdeletion'

export const app = new Elysia()
  .use(data)
  .use(management)
  .use(metadata)
  .use(provisioning)
  .use(userdeletion)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
