import { Elysia } from 'elysia'
import { contacts } from './modules/contacts'
import { districtAdmins } from './modules/districtAdmins'
import { districts } from './modules/districts'
import { schoolAdmins } from './modules/schoolAdmins'
import { schools } from './modules/schools'
import { sections } from './modules/sections'
import { students } from './modules/students'
import { teachers } from './modules/teachers'

export const app = new Elysia()
  .use(contacts)
  .use(districtAdmins)
  .use(districts)
  .use(schoolAdmins)
  .use(schools)
  .use(sections)
  .use(students)
  .use(teachers)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
