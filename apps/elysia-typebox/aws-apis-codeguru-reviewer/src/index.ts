import { Elysia } from 'elysia'
import { associations } from './modules/associations'
import { codereviews } from './modules/codereviews'
import { codereviewsType } from './modules/codereviewsType'
import { feedback } from './modules/feedback'
import { tags } from './modules/tags'

export const app = new Elysia()
  .use(associations)
  .use(codereviews)
  .use(codereviewsType)
  .use(feedback)
  .use(tags)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
