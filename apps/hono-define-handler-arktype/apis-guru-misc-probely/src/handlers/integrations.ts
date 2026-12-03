import { Hono } from 'hono'
import {
  getIntegrationsIndexHandler,
  getIntegrationsJiraCloudProjectsIndexHandler,
  getIntegrationsJiraCloudProjectsProjectIdIssueTypesIndexHandler,
  getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdPrioritiesIndexHandler,
  getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdStatusIndexHandler,
  getIntegrationsJiraServerProjectsIndexHandler,
  getIntegrationsJiraServerProjectsProjectIdIssueTypesIndexHandler,
  getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdPrioritiesIndexHandler,
  getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdStatusIndexHandler,
} from '../routes'

export const integrationsHandler = new Hono()
  .get(
    '/integrations/',
    getIntegrationsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/integrations/jira-cloud/projects/',
    getIntegrationsJiraCloudProjectsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/integrations/jira-cloud/projects/:project_id/issue_types/',
    getIntegrationsJiraCloudProjectsProjectIdIssueTypesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/integrations/jira-cloud/projects/:project_id/issue_types/:issue_type_id/priorities/',
    getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdPrioritiesIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/integrations/jira-cloud/projects/:project_id/issue_types/:issue_type_id/status/',
    getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdStatusIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/integrations/jira-server/projects/',
    getIntegrationsJiraServerProjectsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/integrations/jira-server/projects/:project_id/issue_types/',
    getIntegrationsJiraServerProjectsProjectIdIssueTypesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/integrations/jira-server/projects/:project_id/issue_types/:issue_type_id/priorities/',
    getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdPrioritiesIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/integrations/jira-server/projects/:project_id/issue_types/:issue_type_id/status/',
    getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdStatusIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
