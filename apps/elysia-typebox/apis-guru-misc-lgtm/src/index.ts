import { Elysia } from 'elysia'
import { root } from './modules/root'
import { analyses } from './modules/analyses'
import { codereviews } from './modules/codereviews'
import { issues } from './modules/issues'
import { openapi } from './modules/openapi'
import { operations } from './modules/operations'
import { projects } from './modules/projects'
import { queryjobs } from './modules/queryjobs'
import { snapshots } from './modules/snapshots'
import { system } from './modules/system'

export const app = new Elysia()
  .use(root)
  .use(analyses)
  .use(codereviews)
  .use(issues)
  .use(openapi)
  .use(operations)
  .use(projects)
  .use(queryjobs)
  .use(snapshots)
  .use(system)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
