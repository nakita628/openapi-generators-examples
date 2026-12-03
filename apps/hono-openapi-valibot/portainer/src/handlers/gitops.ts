import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  GitopsFileResponseSchema,
  GitopsRepositoryFilePreviewPayloadSchema,
  PortainerSourceSchema,
  SourcesConnectionTestResultSchema,
  SourcesGitSourceCreatePayloadSchema,
  SourcesGitSourceUpdatePayloadSchema,
  SourcesSourceSchema,
  SourcesSourceAccessUpdatePayloadSchema,
  SourcesSourceDetailSchema,
  SourcesWorkflowSchema,
  WorkflowsStatusSummarySchema,
  WorkflowsWorkflowSchema,
} from '../components'

export const gitopsHandler = new Hono()
  .post(
    '/gitops/repo/file/preview',
    describeRoute({
      description:
        'Retrieve the compose file content based on git repository configuration\n**Access policy**: authenticated',
      operationId: 'GitOperationRepoFilePreview',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GitopsFileResponseSchema) } },
        },
        '400': { description: 'Invalid request' },
        '404': { description: 'Source not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'preview the content of target file in the git repository',
      tags: ['gitops'],
    }),
    validator('json', GitopsRepositoryFilePreviewPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gitops/sources',
    describeRoute({
      description:
        'Returns a deduplicated list of git repositories used across all GitOps workflows.\n**Access policy**: authenticated',
      operationId: 'GitOpsSourcesList',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(SourcesSourceSchema)) } },
        },
        '400': { description: 'Invalid status parameter' },
        '403': { description: 'Access denied' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'List all GitOps sources',
      tags: ['gitops'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          search: v.string(),
          sort: v.string(),
          order: v.string(),
          start: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          status: v.string(),
          type: v.picklist(['git', 'helm', 'oci']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gitops/sources/:id',
    describeRoute({
      description:
        'Returns a single GitOps source with its connection settings and access rules.\n**Access policy**: authenticated',
      operationId: 'GitOpsSourceGet',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SourcesSourceDetailSchema) } },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Access denied' },
        '404': { description: 'Source not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Get a GitOps source by ID',
      tags: ['gitops'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/gitops/sources/:id',
    describeRoute({
      description:
        'Updates an existing GitOps source backed by a Git repository.\n**Access policy**: authenticated',
      operationId: 'GitOpsSourcesUpdateGit',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(PortainerSourceSchema) } },
        },
        '400': { description: 'Invalid request payload' },
        '403': { description: 'Access denied' },
        '404': { description: 'Source not found' },
        '409': { description: 'A source with this URL and credentials already exists' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Update a Git source',
      tags: ['gitops'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', SourcesGitSourceUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/gitops/sources/:id',
    describeRoute({
      description:
        'Deletes an existing GitOps source. Returns 409 if the source is referenced by any workflow or custom template.\n**Access policy**: authenticated',
      operationId: 'GitOpsSourcesDelete',
      responses: {
        '204': { description: 'Source deleted' },
        '400': { description: 'Invalid request' },
        '403': { description: 'Access denied' },
        '404': { description: 'Source not found' },
        '409': { description: 'Source is in use by one or more workflows or custom templates' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Delete a source',
      tags: ['gitops'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/gitops/sources/:id/access',
    describeRoute({
      description:
        'Updates the access control settings for an existing GitOps source.\n**Access policy**: administrator',
      operationId: 'GitOpsSourcesUpdateAccess',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(PortainerSourceSchema) } },
        },
        '400': { description: 'Invalid request payload' },
        '403': { description: 'Access denied' },
        '404': { description: 'Source not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: "Update a GitOps source's access control",
      tags: ['gitops'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', SourcesSourceAccessUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gitops/sources/:id/test',
    describeRoute({
      description:
        'Tests connectivity for a GitOps source, applying optional overrides to the stored configuration.\nThe test ignores the name and interval fields. To send any other field, the user must be the owner of the source or an administrator. Other users can only test the stored settings.\n**Access policy**: authenticated',
      operationId: 'GitOpsSourcesTestById',
      responses: {
        '200': {
          description: 'Connection test result',
          content: { 'application/json': { schema: resolver(SourcesConnectionTestResultSchema) } },
        },
        '400': { description: 'Invalid request payload' },
        '403': {
          description:
            'Access denied, or the request changes settings and the user has no write access to the source',
        },
        '404': { description: 'Source not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Test the connection of a stored source',
      tags: ['gitops'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', SourcesGitSourceUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gitops/sources/:id/workflows',
    describeRoute({
      description:
        'Returns the workflows (stacks or edge stacks) currently deployed from this source.\n**Access policy**: authenticated',
      operationId: 'GitOpsSourceWorkflowsList',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(SourcesWorkflowSchema)) } },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Access denied' },
        '404': { description: 'Source not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'List the workflows using a GitOps source',
      tags: ['gitops'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gitops/sources/git',
    describeRoute({
      description:
        'Creates a new GitOps source backed by a Git repository.\n**Access policy**: authenticated',
      operationId: 'GitOpsSourcesCreateGit',
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(PortainerSourceSchema) } },
        },
        '400': { description: 'Invalid request payload' },
        '403': { description: 'Access denied' },
        '409': { description: 'A source with this URL and credentials already exists' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Create a Git source',
      tags: ['gitops'],
    }),
    validator('json', SourcesGitSourceCreatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gitops/sources/summary',
    describeRoute({
      description: 'Returns a count of sources per status.\n**Access policy**: authenticated',
      operationId: 'GitOpsSourcesSummary',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(WorkflowsStatusSummarySchema) } },
        },
        '403': { description: 'Access denied' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Summarize GitOps source status counts',
      tags: ['gitops'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/gitops/sources/test',
    describeRoute({
      description:
        'Tests connectivity for Git connection details that have not been persisted yet.\n**Access policy**: authenticated',
      operationId: 'GitOpsSourcesTest',
      responses: {
        '200': {
          description: 'Connection test result',
          content: { 'application/json': { schema: resolver(SourcesConnectionTestResultSchema) } },
        },
        '400': { description: 'Invalid request payload' },
        '403': { description: 'Access denied' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Test a Git source connection',
      tags: ['gitops'],
    }),
    validator('json', SourcesGitSourceCreatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gitops/workflows',
    describeRoute({
      description:
        'Returns a list of GitOps workflows, each with its aggregated status and the artifacts it contains.\n**Access policy**: authenticated',
      operationId: 'GitOpsWorkflowsList',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(WorkflowsWorkflowSchema)) } },
        },
        '400': { description: 'Invalid request' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'List all GitOps workflows',
      tags: ['gitops'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          search: v.string(),
          sort: v.picklist(['name', 'status', 'creationDate', 'lastSyncDate']),
          order: v.picklist(['asc', 'desc']),
          start: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          endpointIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          status: v.picklist(['healthy', 'syncing', 'error', 'paused', 'unknown']),
          type: v.literal('stack'),
          platform: v.picklist(['dockerStandalone', 'dockerSwarm', 'kubernetes']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gitops/workflows/:id',
    describeRoute({
      description:
        'Returns the detail view of a single GitOps workflow, with one entry per backing\nstack or edge stack artifact.\n**Access policy**: authenticated',
      operationId: 'GitOpsWorkflowGet',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(WorkflowsWorkflowSchema) } },
        },
        '400': { description: 'Invalid request' },
        '404': { description: 'Workflow not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Get a GitOps workflow by ID',
      tags: ['gitops'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gitops/workflows/summary',
    describeRoute({
      description:
        'Returns a count of workflows per status across all environments.\n**Access policy**: authenticated',
      operationId: 'GitOpsWorkflowsSummary',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(WorkflowsStatusSummarySchema) } },
        },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Summarize GitOps workflow status counts',
      tags: ['gitops'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
