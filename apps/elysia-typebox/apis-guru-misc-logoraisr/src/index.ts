import { Elysia } from 'elysia'
import { previews } from './modules/previews'
import { processes } from './modules/processes'
import { projects } from './modules/projects'
import { reports } from './modules/reports'
import { results } from './modules/results'
import { uploads } from './modules/uploads'

export const app = new Elysia()
  .use(previews)
  .use(processes)
  .use(projects)
  .use(reports)
  .use(results)
  .use(uploads)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
