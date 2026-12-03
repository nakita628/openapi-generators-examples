import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ForbiddenErrorResponse,
  IntegrationsAccountResponse,
  JiraIssuePriorityListResponse,
  JiraIssueStatusListResponse,
  JiraIssueTypeListResponse,
  JiraProjectListResponse,
  NotFoundErrorResponse,
  UnauthorizedErrorResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const integrationsHandler = new Hono()
  .get(
    '/integrations/',
    describeRoute({
      responses: {
        '200': IntegrationsAccountResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      summary: 'Integrations available and installed in the account',
      tags: ['Integrations'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/jira-cloud/projects/',
    describeRoute({
      responses: {
        '200': JiraProjectListResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      summary: 'List Jira Projects',
      tags: ['Jira Cloud Integration'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/jira-cloud/projects/:project_id/issue_types/',
    describeRoute({
      responses: {
        '200': JiraIssueTypeListResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Retrieve project issue types',
      tags: ['Jira Cloud Integration'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ project_id: Type.String({ examples: ['10001'], readOnly: true }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/jira-cloud/projects/:project_id/issue_types/:issue_type_id/priorities/',
    describeRoute({
      responses: {
        '200': JiraIssuePriorityListResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      summary: 'Retrieve issue priorities',
      tags: ['Jira Cloud Integration'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_id: Type.String({ examples: ['10001'], readOnly: true }),
          issue_type_id: Type.String({ examples: ['10003'], readOnly: true }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/jira-cloud/projects/:project_id/issue_types/:issue_type_id/status/',
    describeRoute({
      responses: {
        '200': JiraIssueStatusListResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Retrieve issue statuses',
      tags: ['Jira Cloud Integration'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_id: Type.String({ examples: ['10001'], readOnly: true }),
          issue_type_id: Type.String({ examples: ['10003'], readOnly: true }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/jira-server/projects/',
    describeRoute({
      responses: {
        '200': JiraProjectListResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      summary: 'List Jira Projects',
      tags: ['Jira Server Integration'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/jira-server/projects/:project_id/issue_types/',
    describeRoute({
      responses: {
        '200': JiraIssueTypeListResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Retrieve project issue types',
      tags: ['Jira Server Integration'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ project_id: Type.String({ examples: ['10001'], readOnly: true }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/jira-server/projects/:project_id/issue_types/:issue_type_id/priorities/',
    describeRoute({
      responses: {
        '200': JiraIssuePriorityListResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      summary: 'Retrieve issue priorities',
      tags: ['Jira Server Integration'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_id: Type.String({ examples: ['10001'], readOnly: true }),
          issue_type_id: Type.String({ examples: ['10003'], readOnly: true }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/jira-server/projects/:project_id/issue_types/:issue_type_id/status/',
    describeRoute({
      responses: {
        '200': JiraIssueStatusListResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Retrieve issue statuses',
      tags: ['Jira Server Integration'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_id: Type.String({ examples: ['10001'], readOnly: true }),
          issue_type_id: Type.String({ examples: ['10003'], readOnly: true }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
