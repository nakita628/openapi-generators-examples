import { Elysia } from 'elysia'
import { invitations } from './modules/invitations'
import { customDataIdentifiers } from './modules/customDataIdentifiers'
import { allowLists } from './modules/allowLists'
import { jobs } from './modules/jobs'
import { findingsfilters } from './modules/findingsfilters'
import { members } from './modules/members'
import { findings } from './modules/findings'
import { datasources } from './modules/datasources'
import { admin } from './modules/admin'
import { macie } from './modules/macie'
import { adminAdminaccountid } from './modules/adminAdminaccountid'
import { administrator } from './modules/administrator'
import { master } from './modules/master'
import { automatedDiscovery } from './modules/automatedDiscovery'
import { classificationExportConfiguration } from './modules/classificationExportConfiguration'
import { classificationScopes } from './modules/classificationScopes'
import { findingsPublicationConfiguration } from './modules/findingsPublicationConfiguration'
import { resourceProfilesResourcearn } from './modules/resourceProfilesResourcearn'
import { revealConfiguration } from './modules/revealConfiguration'
import { templates } from './modules/templates'
import { usage } from './modules/usage'
import { managedDataIdentifiers } from './modules/managedDataIdentifiers'
import { resourceProfiles } from './modules/resourceProfiles'
import { tags } from './modules/tags'

export const app = new Elysia()
  .use(invitations)
  .use(customDataIdentifiers)
  .use(allowLists)
  .use(jobs)
  .use(findingsfilters)
  .use(members)
  .use(findings)
  .use(datasources)
  .use(admin)
  .use(macie)
  .use(adminAdminaccountid)
  .use(administrator)
  .use(master)
  .use(automatedDiscovery)
  .use(classificationExportConfiguration)
  .use(classificationScopes)
  .use(findingsPublicationConfiguration)
  .use(resourceProfilesResourcearn)
  .use(revealConfiguration)
  .use(templates)
  .use(usage)
  .use(managedDataIdentifiers)
  .use(resourceProfiles)
  .use(tags)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
