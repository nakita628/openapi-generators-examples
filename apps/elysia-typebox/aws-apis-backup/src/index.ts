import { Elysia } from 'elysia'
import { backup } from './modules/backup'
import { backupVaults } from './modules/backupVaults'
import { audit } from './modules/audit'
import { legalHolds } from './modules/legalHolds'
import { backupJobs } from './modules/backupJobs'
import { copyJobs } from './modules/copyJobs'
import { globalSettings } from './modules/globalSettings'
import { resources } from './modules/resources'
import { accountSettings } from './modules/accountSettings'
import { restoreJobs } from './modules/restoreJobs'
import { supportedResourceTypes } from './modules/supportedResourceTypes'
import { tags } from './modules/tags'
import { untag } from './modules/untag'

export const app = new Elysia()
  .use(backup)
  .use(backupVaults)
  .use(audit)
  .use(legalHolds)
  .use(backupJobs)
  .use(copyJobs)
  .use(globalSettings)
  .use(resources)
  .use(accountSettings)
  .use(restoreJobs)
  .use(supportedResourceTypes)
  .use(tags)
  .use(untag)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
