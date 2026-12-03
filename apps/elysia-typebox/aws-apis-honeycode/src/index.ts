import { Elysia } from 'elysia'
import { workbooks } from './modules/workbooks'
import { screendata } from './modules/screendata'
import { tags } from './modules/tags'

export const app = new Elysia().use(workbooks).use(screendata).use(tags)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
