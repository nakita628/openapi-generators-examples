import { Elysia } from 'elysia'
import { info } from './modules/info'
import { links } from './modules/links'
import { references } from './modules/references'
import { structures } from './modules/structures'
import { versions } from './modules/versions'

export const app = new Elysia().use(info).use(links).use(references).use(structures).use(versions)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
