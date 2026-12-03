import { Elysia } from 'elysia'
import { auth } from './modules/auth'
import { patient } from './modules/patient'
import { patientmanagement } from './modules/patientmanagement'
import { user } from './modules/user'

export const app = new Elysia().use(auth).use(patient).use(patientmanagement).use(user)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
