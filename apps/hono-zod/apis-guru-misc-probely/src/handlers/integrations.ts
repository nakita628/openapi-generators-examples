import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const integrationsHandler = new Hono()
  .get('/integrations/', (c) => { throw new Error('Not implemented') })
  .get('/integrations/jira-cloud/projects/', (c) => { throw new Error('Not implemented') })
  .get(
    '/integrations/jira-cloud/projects/:project_id/issue_types/',
    sValidator(
      'param',
      z.object({ project_id: z.string().meta({ examples: ['10001'], readOnly: true }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/jira-cloud/projects/:project_id/issue_types/:issue_type_id/priorities/',
    sValidator(
      'param',
      z.object({
        project_id: z.string().meta({ examples: ['10001'], readOnly: true }),
        issue_type_id: z.string().meta({ examples: ['10003'], readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/jira-cloud/projects/:project_id/issue_types/:issue_type_id/status/',
    sValidator(
      'param',
      z.object({
        project_id: z.string().meta({ examples: ['10001'], readOnly: true }),
        issue_type_id: z.string().meta({ examples: ['10003'], readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/integrations/jira-server/projects/', (c) => { throw new Error('Not implemented') })
  .get(
    '/integrations/jira-server/projects/:project_id/issue_types/',
    sValidator(
      'param',
      z.object({ project_id: z.string().meta({ examples: ['10001'], readOnly: true }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/jira-server/projects/:project_id/issue_types/:issue_type_id/priorities/',
    sValidator(
      'param',
      z.object({
        project_id: z.string().meta({ examples: ['10001'], readOnly: true }),
        issue_type_id: z.string().meta({ examples: ['10003'], readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/jira-server/projects/:project_id/issue_types/:issue_type_id/status/',
    sValidator(
      'param',
      z.object({
        project_id: z.string().meta({ examples: ['10001'], readOnly: true }),
        issue_type_id: z.string().meta({ examples: ['10003'], readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
