import { initTRPC } from '@trpc/server'
import { authenticationRouter } from './authentication'
import { combinedSubmissionsRouter } from './combined-submissions'
import { combinedSubmissionsV2Router } from './combined-submissions-v2'
import { customFilesRouter } from './custom-files'
import { dataRequestsRouter } from './data-requests'
import { foldersRouter } from './folders'
import { submissionsRouter } from './submissions'
import { templatesRouter } from './templates'
import { templatesDescCachedUploadRouter } from './templates-desc-cached-upload'
import { templatesDescHtmlRouter } from './templates-desc-html'
import { uploadsRouter } from './uploads'

const t = initTRPC.create()

export const appRouter = t.router({
  authentication: authenticationRouter,
  combinedSubmissions: combinedSubmissionsRouter,
  combinedSubmissionsV2: combinedSubmissionsV2Router,
  customFiles: customFilesRouter,
  dataRequests: dataRequestsRouter,
  folders: foldersRouter,
  submissions: submissionsRouter,
  templates: templatesRouter,
  templatesDescCachedUpload: templatesDescCachedUploadRouter,
  templatesDescHtml: templatesDescHtmlRouter,
  uploads: uploadsRouter,
})
