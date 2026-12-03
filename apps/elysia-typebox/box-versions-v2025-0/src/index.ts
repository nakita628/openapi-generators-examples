import { Elysia } from 'elysia'
import { docgenTemplates } from './modules/docgenTemplates'
import { docgenJobs } from './modules/docgenJobs'
import { docgenTemplateJobs } from './modules/docgenTemplateJobs'
import { docgenBatchJobs } from './modules/docgenBatchJobs'
import { docgenBatches } from './modules/docgenBatches'
import { enterpriseConfigurations } from './modules/enterpriseConfigurations'
import { hubs } from './modules/hubs'
import { enterpriseHubs } from './modules/enterpriseHubs'
import { hubCollaborations } from './modules/hubCollaborations'
import { hubItems } from './modules/hubItems'
import { hubDocumentPages } from './modules/hubDocumentPages'
import { hubDocumentBlocks } from './modules/hubDocumentBlocks'
import { shieldLists } from './modules/shieldLists'
import { archives } from './modules/archives'
import { externalUsers } from './modules/externalUsers'

export const app = new Elysia()
  .use(docgenTemplates)
  .use(docgenJobs)
  .use(docgenTemplateJobs)
  .use(docgenBatchJobs)
  .use(docgenBatches)
  .use(enterpriseConfigurations)
  .use(hubs)
  .use(enterpriseHubs)
  .use(hubCollaborations)
  .use(hubItems)
  .use(hubDocumentPages)
  .use(hubDocumentBlocks)
  .use(shieldLists)
  .use(archives)
  .use(externalUsers)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
