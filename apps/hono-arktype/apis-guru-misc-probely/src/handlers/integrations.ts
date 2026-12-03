import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const integrationsHandler = new Hono()
  .get('/integrations/', (c) => { throw new Error('Not implemented') })
  .get('/integrations/jira-cloud/projects/', (c) => { throw new Error('Not implemented') })
  .get(
    '/integrations/jira-cloud/projects/:project_id/issue_types/',
    sValidator('param', type({ project_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/jira-cloud/projects/:project_id/issue_types/:issue_type_id/priorities/',
    sValidator('param', type({ project_id: 'string', issue_type_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/jira-cloud/projects/:project_id/issue_types/:issue_type_id/status/',
    sValidator('param', type({ project_id: 'string', issue_type_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/integrations/jira-server/projects/', (c) => { throw new Error('Not implemented') })
  .get(
    '/integrations/jira-server/projects/:project_id/issue_types/',
    sValidator('param', type({ project_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/jira-server/projects/:project_id/issue_types/:issue_type_id/priorities/',
    sValidator('param', type({ project_id: 'string', issue_type_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/jira-server/projects/:project_id/issue_types/:issue_type_id/status/',
    sValidator('param', type({ project_id: 'string', issue_type_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
