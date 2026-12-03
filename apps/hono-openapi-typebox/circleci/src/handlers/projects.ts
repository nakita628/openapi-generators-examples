import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PipelineDefinitionSchema,
  PipelineDefinitionListSchema,
  CreatePipelineDefinitionRequestSchema,
  UpdatePipelineDefinitionRequestSchema,
  PipelineDefinitionDeletedSchema,
  TriggerSchema,
  TriggerListSchema,
  CreateTriggerRequestSchema,
  UpdateTriggerRequestSchema,
  TriggerDeletedSchema,
  RollbackProjectRequestSchema,
  RollbackProjectResponseSchema,
  _401InvalidTokenResponse,
  _404EntityNotFoundResponse,
  _500InternalServerErrorResponse,
  _400UnexpectedRequestBodyResponse,
  _409EntityConflictResponse,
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

export const projectsHandler = new Hono()
  .get(
    '/projects/:project_id/pipeline-definitions',
    describeRoute({
      operationId: 'listPipelineDefinitions',
      summary: 'List pipeline definitions',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nList all pipeline definitions for a given project. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.',
      tags: ['Pipeline Definition'],
      responses: {
        '200': {
          description: 'Successful response.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PipelineDefinitionListSchema)),
            },
          },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '401': _401InvalidTokenResponse,
        '404': _404EntityNotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/pipeline-definitions',
    describeRoute({
      operationId: 'createPipelineDefinition',
      summary: 'Create pipeline definition',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nCreate a pipeline definition for a given project. Currently only supported for pipeline definitions where `config_source.provider` is `github_app` or `github_server`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.',
      tags: ['Pipeline Definition'],
      responses: {
        '200': {
          description: 'Successful response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PipelineDefinitionSchema)) },
          },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '401': _401InvalidTokenResponse,
        '404': _404EntityNotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_id: Type.String() }))),
    validator('json', toStandardSchemaV1(CreatePipelineDefinitionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/pipeline-definitions/:pipeline_definition_id',
    describeRoute({
      operationId: 'getPipelineDefinition',
      summary: 'Get pipeline definition',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nGet details for a pipeline definition. Currently only supported for pipeline definitions where `config_source.provider` is `github_app`, `github_server`, `github_oauth`, `bitbucket_oauth` or `gitlab`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.',
      tags: ['Pipeline Definition'],
      responses: {
        '200': {
          description: 'Successful response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PipelineDefinitionSchema)) },
          },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '401': _401InvalidTokenResponse,
        '404': _404EntityNotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ project_id: Type.String(), pipeline_definition_id: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/pipeline-definitions/:pipeline_definition_id',
    describeRoute({
      operationId: 'deletePipelineDefinition',
      summary: 'Delete pipeline definition',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nDelete pipeline definition. Currently only supported for pipeline definitions where `config_source.provider` is `github_app` or `github_server`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.',
      tags: ['Pipeline Definition'],
      responses: {
        '200': {
          description: 'Successful response.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PipelineDefinitionDeletedSchema)),
            },
          },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '401': _401InvalidTokenResponse,
        '404': _404EntityNotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ project_id: Type.String(), pipeline_definition_id: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:project_id/pipeline-definitions/:pipeline_definition_id',
    describeRoute({
      operationId: 'updatePipelineDefinition',
      summary: 'Update pipeline definition',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nUpdate pipeline definition. Currently only supported for pipeline definitions where `config_source.provider` is `github_app` or `github_server`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.',
      tags: ['Pipeline Definition'],
      responses: {
        '200': {
          description: 'Successful response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PipelineDefinitionSchema)) },
          },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '401': _401InvalidTokenResponse,
        '404': _404EntityNotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ project_id: Type.String(), pipeline_definition_id: Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdatePipelineDefinitionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/pipeline-definitions/:pipeline_definition_id/triggers',
    describeRoute({
      operationId: 'listPipelineDefinitionTriggers',
      summary: 'List pipeline definition triggers',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nList all triggers for a given pipeline definition. Currently only supported for pipeline definitions where `config_source.provider` is `github_oauth`, `github_app`, `github_server`, or `schedule`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.',
      tags: ['Trigger'],
      responses: {
        '200': {
          description: 'Successful response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TriggerListSchema)) },
          },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '401': _401InvalidTokenResponse,
        '404': _404EntityNotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ project_id: Type.String(), pipeline_definition_id: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/pipeline-definitions/:pipeline_definition_id/triggers',
    describeRoute({
      operationId: 'createTrigger',
      summary: 'Create trigger',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nCreate a trigger for a given pipeline definition. Currently only supported for pipeline definitions where `config_source.provider` is `github_oauth`, `github_app`, `github_server`, or `schedule`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.',
      tags: ['Trigger'],
      responses: {
        '200': {
          description: 'Successful response.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TriggerSchema)),
              examples: {
                github_app_response: {
                  summary: 'GitHub App trigger',
                  value: {
                    id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
                    event_name: '',
                    event_source: {
                      provider: 'github_app',
                      repo: { full_name: 'my-org/my-repo', external_id: '123456789' },
                    },
                    event_preset: 'all-pushes',
                    checkout_ref: '',
                    config_ref: '',
                    disabled: false,
                  },
                },
                github_oauth_response: {
                  summary: 'GitHub OAuth trigger',
                  value: {
                    id: 'b2c3d4e5-f6a7-8901-bcde-f12345678901',
                    event_name: 'Implicit trigger associated with an OAuth-based project.',
                    event_source: {
                      provider: 'github_oauth',
                      repo: { full_name: 'my-org/my-repo', external_id: '123456789' },
                    },
                    checkout_ref: '',
                    config_ref: '',
                  },
                },
                github_server_response: {
                  summary: 'GitHub Server trigger',
                  value: {
                    id: 'c3d4e5f6-a7b8-9012-cdef-123456789012',
                    event_name: '',
                    event_source: {
                      provider: 'github_server',
                      repo: { full_name: 'my-ghes-org/my-repo', external_id: '987654321' },
                    },
                    event_preset: 'all-pushes',
                    checkout_ref: '',
                    config_ref: '',
                    disabled: false,
                  },
                },
                webhook_response: {
                  summary: 'Custom webhook trigger',
                  value: {
                    id: 'd4e5f6a7-b8c9-0123-defa-234567890123',
                    event_name: 'monitor-alert',
                    event_source: {
                      provider: 'webhook',
                      webhook: {
                        url: 'https://internal.circleci.com/private/soc/e/abcdef12-3456-7890-abcd-ef1234567890?secret=<webhook-secret>',
                        sender: 'datadog',
                      },
                    },
                    checkout_ref: 'main',
                    config_ref: 'main',
                    disabled: false,
                  },
                },
                schedule_response: {
                  summary: 'Schedule trigger',
                  value: {
                    id: 'e5f6a7b8-c9d0-1234-efab-345678901234',
                    event_name: 'weekday-morning-build',
                    event_source: {
                      provider: 'schedule',
                      schedule: {
                        cron_expression: '0 9 * * 1-5',
                        attribution_actor: { id: 'f6a7b8c9-d0e1-2345-fabc-456789012345' },
                      },
                    },
                    checkout_ref: 'main',
                    config_ref: 'main',
                    disabled: false,
                    parameters: { deploy_env: 'staging' },
                  },
                },
              },
            },
          },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '401': _401InvalidTokenResponse,
        '404': _404EntityNotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ project_id: Type.String(), pipeline_definition_id: Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateTriggerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/triggers/:trigger_id',
    describeRoute({
      operationId: 'getTrigger',
      summary: 'Get trigger',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nGet details for a trigger. Currently only supported for triggers where `event_source.provider` is `github_oauth`, `github_app`, `github_server`, `webhook`, or `schedule`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.',
      tags: ['Trigger'],
      responses: {
        '200': {
          description: 'Successful response.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TriggerSchema)) } },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '401': _401InvalidTokenResponse,
        '404': _404EntityNotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ project_id: Type.String(), trigger_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/triggers/:trigger_id',
    describeRoute({
      operationId: 'deleteTrigger',
      summary: 'Delete trigger',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nDelete a trigger. Currently only supported for triggers where `event_source.provider` is `github_oauth`, `github_app`, `github_server`, `webhook`, or `schedule`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.',
      tags: ['Trigger'],
      responses: {
        '200': {
          description: 'Successful response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TriggerDeletedSchema)) },
          },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '401': _401InvalidTokenResponse,
        '404': _404EntityNotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ project_id: Type.String(), trigger_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:project_id/triggers/:trigger_id',
    describeRoute({
      operationId: 'updateTrigger',
      summary: 'Update trigger',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nUpdate a trigger. Currently only supported for triggers where `event_source.provider` is `github_oauth`, `github_app`, `github_server`, `webhook`, or `schedule`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.',
      tags: ['Trigger'],
      responses: {
        '200': {
          description: 'Successful response.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TriggerSchema)) } },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '401': _401InvalidTokenResponse,
        '404': _404EntityNotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ project_id: Type.String(), trigger_id: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(UpdateTriggerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/rollback',
    describeRoute({
      operationId: 'rollbackProject',
      summary: 'Rollback a project',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nPerforms a rollback operation by triggering a rollback pipeline.',
      tags: ['Rollback'],
      responses: {
        '202': {
          description: 'Rollback request accepted.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RollbackProjectResponseSchema)),
            },
          },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '404': _404EntityNotFoundResponse,
        '409': _409EntityConflictResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ project_id: Type.String() }))),
    validator('json', toStandardSchemaV1(RollbackProjectRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
