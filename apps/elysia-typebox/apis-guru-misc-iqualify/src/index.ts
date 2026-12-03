import { Elysia } from 'elysia'
import { root } from './modules/root'
import { courseMappings } from './modules/courseMappings'
import { courses } from './modules/courses'
import { offerings } from './modules/offerings'
import { org } from './modules/org'
import { users } from './modules/users'

export const app = new Elysia()
  .use(root)
  .use(courseMappings)
  .use(courses)
  .use(offerings)
  .use(org)
  .use(users)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
