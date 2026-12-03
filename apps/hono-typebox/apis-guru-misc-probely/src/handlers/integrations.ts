import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const integrationsHandler = new Hono()
  .get('/integrations/', (c) => { throw new Error('Not implemented') })
  .get('/integrations/jira-cloud/projects/', (c) => { throw new Error('Not implemented') })
  .get(
    '/integrations/jira-cloud/projects/:project_id/issue_types/',
    tbValidator(
      'param',
      Type.Object({ project_id: Type.String({ examples: ['10001'], readOnly: true }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/jira-cloud/projects/:project_id/issue_types/:issue_type_id/priorities/',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ examples: ['10001'], readOnly: true }),
        issue_type_id: Type.String({ examples: ['10003'], readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/jira-cloud/projects/:project_id/issue_types/:issue_type_id/status/',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ examples: ['10001'], readOnly: true }),
        issue_type_id: Type.String({ examples: ['10003'], readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/integrations/jira-server/projects/', (c) => { throw new Error('Not implemented') })
  .get(
    '/integrations/jira-server/projects/:project_id/issue_types/',
    tbValidator(
      'param',
      Type.Object({ project_id: Type.String({ examples: ['10001'], readOnly: true }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/jira-server/projects/:project_id/issue_types/:issue_type_id/priorities/',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ examples: ['10001'], readOnly: true }),
        issue_type_id: Type.String({ examples: ['10003'], readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/jira-server/projects/:project_id/issue_types/:issue_type_id/status/',
    tbValidator(
      'param',
      Type.Object({
        project_id: Type.String({ examples: ['10001'], readOnly: true }),
        issue_type_id: Type.String({ examples: ['10003'], readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
