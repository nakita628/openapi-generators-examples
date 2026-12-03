import { Elysia } from 'elysia'
import { laws } from './modules/laws'
import { lawRevisions } from './modules/lawRevisions'
import { lawData } from './modules/lawData'
import { attachment } from './modules/attachment'
import { keyword } from './modules/keyword'
import { lawFile } from './modules/lawFile'

export const app = new Elysia()
  .use(laws)
  .use(lawRevisions)
  .use(lawData)
  .use(attachment)
  .use(keyword)
  .use(lawFile)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
