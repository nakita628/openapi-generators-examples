import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const integrationsHandler = new Hono()
  .get('/integrations/', (c) => { throw new Error('Not implemented') })
  .get('/integrations/jira-cloud/projects/', (c) => { throw new Error('Not implemented') })
  .get(
    '/integrations/jira-cloud/projects/:project_id/issue_types/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({ jsonSchemaExamples: ['10001'], readOnly: true }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/jira-cloud/projects/:project_id/issue_types/:issue_type_id/priorities/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({ jsonSchemaExamples: ['10001'], readOnly: true }),
          issue_type_id: Schema.String.annotate({ jsonSchemaExamples: ['10003'], readOnly: true }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/jira-cloud/projects/:project_id/issue_types/:issue_type_id/status/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({ jsonSchemaExamples: ['10001'], readOnly: true }),
          issue_type_id: Schema.String.annotate({ jsonSchemaExamples: ['10003'], readOnly: true }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/integrations/jira-server/projects/', (c) => { throw new Error('Not implemented') })
  .get(
    '/integrations/jira-server/projects/:project_id/issue_types/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({ jsonSchemaExamples: ['10001'], readOnly: true }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/jira-server/projects/:project_id/issue_types/:issue_type_id/priorities/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({ jsonSchemaExamples: ['10001'], readOnly: true }),
          issue_type_id: Schema.String.annotate({ jsonSchemaExamples: ['10003'], readOnly: true }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/jira-server/projects/:project_id/issue_types/:issue_type_id/status/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({ jsonSchemaExamples: ['10001'], readOnly: true }),
          issue_type_id: Schema.String.annotate({ jsonSchemaExamples: ['10003'], readOnly: true }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
