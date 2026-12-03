import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GitopsFileResponseSchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '404': { description: 'Source not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'preview the content of target file in the git repository',
      tags: ['gitops'],
    }),
    validator('json', Schema.toStandardSchemaV1(GitopsRepositoryFilePreviewPayloadSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SourcesSourceSchema))),
            },
          },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          status: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['git', 'helm', 'oci'])),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourcesSourceDetailSchema)),
            },
          },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortainerSourceSchema)),
            },
          },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SourcesGitSourceUpdatePayloadSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortainerSourceSchema)),
            },
          },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SourcesSourceAccessUpdatePayloadSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourcesConnectionTestResultSchema)),
            },
          },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SourcesGitSourceUpdatePayloadSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SourcesWorkflowSchema))),
            },
          },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortainerSourceSchema)),
            },
          },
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
    validator('json', Schema.toStandardSchemaV1(SourcesGitSourceCreatePayloadSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkflowsStatusSummarySchema)),
            },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourcesConnectionTestResultSchema)),
            },
          },
        },
        '400': { description: 'Invalid request payload' },
        '403': { description: 'Access denied' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Test a Git source connection',
      tags: ['gitops'],
    }),
    validator('json', Schema.toStandardSchemaV1(SourcesGitSourceCreatePayloadSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(WorkflowsWorkflowSchema))),
            },
          },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(
            Schema.Literals(['name', 'status', 'creationDate', 'lastSyncDate']),
          ),
          order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          start: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          endpointIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['healthy', 'syncing', 'error', 'paused', 'unknown']),
          ),
          type: Schema.optionalKey(Schema.Literal('stack')),
          platform: Schema.optionalKey(
            Schema.Literals(['dockerStandalone', 'dockerSwarm', 'kubernetes']),
          ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkflowsWorkflowSchema)),
            },
          },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkflowsStatusSummarySchema)),
            },
          },
        },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Summarize GitOps workflow status counts',
      tags: ['gitops'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
