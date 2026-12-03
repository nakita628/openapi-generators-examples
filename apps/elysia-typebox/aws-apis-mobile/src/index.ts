import { Elysia } from 'elysia'
import { projects } from './modules/projects'
import { bundles } from './modules/bundles'
import { projectProjectid } from './modules/projectProjectid'
import { exports } from './modules/exports'
import { updateProjectid } from './modules/updateProjectid'

export const app = new Elysia()
  .use(projects)
  .use(bundles)
  .use(projectProjectid)
  .use(exports)
  .use(updateProjectid)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
