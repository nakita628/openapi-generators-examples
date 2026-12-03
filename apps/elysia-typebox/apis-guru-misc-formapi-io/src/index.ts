import { Elysia } from 'elysia'
import { authentication } from './modules/authentication'
import { combinedSubmissions } from './modules/combinedSubmissions'
import { combinedSubmissionsV2 } from './modules/combinedSubmissionsV2'
import { customFiles } from './modules/customFiles'
import { dataRequests } from './modules/dataRequests'
import { folders } from './modules/folders'
import { submissions } from './modules/submissions'
import { templates } from './modules/templates'
import { templatesDescCachedUpload } from './modules/templatesDescCachedUpload'
import { templatesDescHtml } from './modules/templatesDescHtml'
import { uploads } from './modules/uploads'

export const app = new Elysia()
  .use(authentication)
  .use(combinedSubmissions)
  .use(combinedSubmissionsV2)
  .use(customFiles)
  .use(dataRequests)
  .use(folders)
  .use(submissions)
  .use(templates)
  .use(templatesDescCachedUpload)
  .use(templatesDescHtml)
  .use(uploads)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
