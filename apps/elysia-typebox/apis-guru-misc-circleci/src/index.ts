import { Elysia } from 'elysia'
import { me } from './modules/me'
import { project } from './modules/project'
import { projects } from './modules/projects'
import { recentBuilds } from './modules/recentBuilds'
import { user } from './modules/user'

export const app = new Elysia().use(me).use(project).use(projects).use(recentBuilds).use(user)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
