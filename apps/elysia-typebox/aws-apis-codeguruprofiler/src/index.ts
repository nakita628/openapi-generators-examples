import { Elysia } from 'elysia'
import { profilinggroups } from './modules/profilinggroups'
import { profilinggroupsClienttoken } from './modules/profilinggroupsClienttoken'
import { internal } from './modules/internal'
import { tags } from './modules/tags'

export const app = new Elysia()
  .use(profilinggroups)
  .use(profilinggroupsClienttoken)
  .use(internal)
  .use(tags)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
