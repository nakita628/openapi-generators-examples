import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const integrationsHandler = new Hono()
  .get('/integrations/', (c) => { throw new Error('Not implemented') })
  .get('/integrations/jira-cloud/projects/', (c) => { throw new Error('Not implemented') })
  .get(
    '/integrations/jira-cloud/projects/:project_id/issue_types/',
    sValidator(
      'param',
      v.object({
        project_id: v.pipe(v.string(), v.metadata({ examples: ['10001'], readOnly: true })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/jira-cloud/projects/:project_id/issue_types/:issue_type_id/priorities/',
    sValidator(
      'param',
      v.object({
        project_id: v.pipe(v.string(), v.metadata({ examples: ['10001'], readOnly: true })),
        issue_type_id: v.pipe(v.string(), v.metadata({ examples: ['10003'], readOnly: true })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/jira-cloud/projects/:project_id/issue_types/:issue_type_id/status/',
    sValidator(
      'param',
      v.object({
        project_id: v.pipe(v.string(), v.metadata({ examples: ['10001'], readOnly: true })),
        issue_type_id: v.pipe(v.string(), v.metadata({ examples: ['10003'], readOnly: true })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/integrations/jira-server/projects/', (c) => { throw new Error('Not implemented') })
  .get(
    '/integrations/jira-server/projects/:project_id/issue_types/',
    sValidator(
      'param',
      v.object({
        project_id: v.pipe(v.string(), v.metadata({ examples: ['10001'], readOnly: true })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/jira-server/projects/:project_id/issue_types/:issue_type_id/priorities/',
    sValidator(
      'param',
      v.object({
        project_id: v.pipe(v.string(), v.metadata({ examples: ['10001'], readOnly: true })),
        issue_type_id: v.pipe(v.string(), v.metadata({ examples: ['10003'], readOnly: true })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/jira-server/projects/:project_id/issue_types/:issue_type_id/status/',
    sValidator(
      'param',
      v.object({
        project_id: v.pipe(v.string(), v.metadata({ examples: ['10001'], readOnly: true })),
        issue_type_id: v.pipe(v.string(), v.metadata({ examples: ['10003'], readOnly: true })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
