import { Elysia } from 'elysia'
import {
  CreatePipelineDefinitionRequestSchema,
  CreateTriggerRequestSchema,
  PipelineDefinitionSchema,
  PipelineDefinitionDeletedSchema,
  PipelineDefinitionListSchema,
  PipelineDefinitionRepoSchema,
  RollbackProjectRequestSchema,
  RollbackProjectResponseSchema,
  TriggerSchema,
  TriggerDeletedSchema,
  TriggerListSchema,
  TriggerEventPresetSchema,
  UpdatePipelineDefinitionRequestSchema,
  UpdateTriggerRequestSchema,
} from '../../components/schemas'
import { ProjectsModel } from './model'

export const projects = new Elysia()
  .model({
    CreatePipelineDefinitionRequest: CreatePipelineDefinitionRequestSchema,
    CreateTriggerRequest: CreateTriggerRequestSchema,
    PipelineDefinition: PipelineDefinitionSchema,
    PipelineDefinitionDeleted: PipelineDefinitionDeletedSchema,
    PipelineDefinitionList: PipelineDefinitionListSchema,
    PipelineDefinitionRepo: PipelineDefinitionRepoSchema,
    RollbackProjectRequest: RollbackProjectRequestSchema,
    RollbackProjectResponse: RollbackProjectResponseSchema,
    Trigger: TriggerSchema,
    TriggerDeleted: TriggerDeletedSchema,
    TriggerList: TriggerListSchema,
    TriggerEventPreset: TriggerEventPresetSchema,
    UpdatePipelineDefinitionRequest: UpdatePipelineDefinitionRequestSchema,
    UpdateTriggerRequest: UpdateTriggerRequestSchema,
  })
  .get('/projects/:project_id/pipeline-definitions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.listPipelineDefinitionsParams,
    response: {
      200: 'PipelineDefinitionList',
      400: ProjectsModel.listPipelineDefinitionsResponse400,
      401: ProjectsModel.listPipelineDefinitionsResponse401,
      404: ProjectsModel.listPipelineDefinitionsResponse404,
      500: ProjectsModel.listPipelineDefinitionsResponse500,
    },
    detail: {
      tags: ['Pipeline Definition'],
      summary: 'List pipeline definitions',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nList all pipeline definitions for a given project. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.',
      operationId: 'listPipelineDefinitions',
    },
  })
  .post('/projects/:project_id/pipeline-definitions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.createPipelineDefinitionParams,
    body: 'CreatePipelineDefinitionRequest',
    response: {
      200: 'PipelineDefinition',
      400: ProjectsModel.createPipelineDefinitionResponse400,
      401: ProjectsModel.createPipelineDefinitionResponse401,
      404: ProjectsModel.createPipelineDefinitionResponse404,
      500: ProjectsModel.createPipelineDefinitionResponse500,
    },
    detail: {
      tags: ['Pipeline Definition'],
      summary: 'Create pipeline definition',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nCreate a pipeline definition for a given project. Currently only supported for pipeline definitions where `config_source.provider` is `github_app` or `github_server`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.',
      operationId: 'createPipelineDefinition',
    },
  })
  .get('/projects/:project_id/pipeline-definitions/:pipeline_definition_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getPipelineDefinitionParams,
    response: {
      200: 'PipelineDefinition',
      400: ProjectsModel.getPipelineDefinitionResponse400,
      401: ProjectsModel.getPipelineDefinitionResponse401,
      404: ProjectsModel.getPipelineDefinitionResponse404,
      500: ProjectsModel.getPipelineDefinitionResponse500,
    },
    detail: {
      tags: ['Pipeline Definition'],
      summary: 'Get pipeline definition',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nGet details for a pipeline definition. Currently only supported for pipeline definitions where `config_source.provider` is `github_app`, `github_server`, `github_oauth`, `bitbucket_oauth` or `gitlab`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.',
      operationId: 'getPipelineDefinition',
    },
  })
  .delete(
    '/projects/:project_id/pipeline-definitions/:pipeline_definition_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.deletePipelineDefinitionParams,
      response: {
        200: 'PipelineDefinitionDeleted',
        400: ProjectsModel.deletePipelineDefinitionResponse400,
        401: ProjectsModel.deletePipelineDefinitionResponse401,
        404: ProjectsModel.deletePipelineDefinitionResponse404,
        500: ProjectsModel.deletePipelineDefinitionResponse500,
      },
      detail: {
        tags: ['Pipeline Definition'],
        summary: 'Delete pipeline definition',
        description:
          '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nDelete pipeline definition. Currently only supported for pipeline definitions where `config_source.provider` is `github_app` or `github_server`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.',
        operationId: 'deletePipelineDefinition',
      },
    },
  )
  .patch(
    '/projects/:project_id/pipeline-definitions/:pipeline_definition_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.updatePipelineDefinitionParams,
      body: 'UpdatePipelineDefinitionRequest',
      response: {
        200: 'PipelineDefinition',
        400: ProjectsModel.updatePipelineDefinitionResponse400,
        401: ProjectsModel.updatePipelineDefinitionResponse401,
        404: ProjectsModel.updatePipelineDefinitionResponse404,
        500: ProjectsModel.updatePipelineDefinitionResponse500,
      },
      detail: {
        tags: ['Pipeline Definition'],
        summary: 'Update pipeline definition',
        description:
          '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nUpdate pipeline definition. Currently only supported for pipeline definitions where `config_source.provider` is `github_app` or `github_server`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.',
        operationId: 'updatePipelineDefinition',
      },
    },
  )
  .get(
    '/projects/:project_id/pipeline-definitions/:pipeline_definition_id/triggers',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.listPipelineDefinitionTriggersParams,
      response: {
        200: 'TriggerList',
        400: ProjectsModel.listPipelineDefinitionTriggersResponse400,
        401: ProjectsModel.listPipelineDefinitionTriggersResponse401,
        404: ProjectsModel.listPipelineDefinitionTriggersResponse404,
        500: ProjectsModel.listPipelineDefinitionTriggersResponse500,
      },
      detail: {
        tags: ['Trigger'],
        summary: 'List pipeline definition triggers',
        description:
          '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nList all triggers for a given pipeline definition. Currently only supported for pipeline definitions where `config_source.provider` is `github_oauth`, `github_app`, `github_server`, or `schedule`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.',
        operationId: 'listPipelineDefinitionTriggers',
      },
    },
  )
  .post(
    '/projects/:project_id/pipeline-definitions/:pipeline_definition_id/triggers',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.createTriggerParams,
      body: 'CreateTriggerRequest',
      response: {
        200: 'Trigger',
        400: ProjectsModel.createTriggerResponse400,
        401: ProjectsModel.createTriggerResponse401,
        404: ProjectsModel.createTriggerResponse404,
        500: ProjectsModel.createTriggerResponse500,
      },
      detail: {
        tags: ['Trigger'],
        summary: 'Create trigger',
        description:
          '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nCreate a trigger for a given pipeline definition. Currently only supported for pipeline definitions where `config_source.provider` is `github_oauth`, `github_app`, `github_server`, or `schedule`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.',
        operationId: 'createTrigger',
      },
    },
  )
  .get('/projects/:project_id/triggers/:trigger_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getTriggerParams,
    response: {
      200: 'Trigger',
      400: ProjectsModel.getTriggerResponse400,
      401: ProjectsModel.getTriggerResponse401,
      404: ProjectsModel.getTriggerResponse404,
      500: ProjectsModel.getTriggerResponse500,
    },
    detail: {
      tags: ['Trigger'],
      summary: 'Get trigger',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nGet details for a trigger. Currently only supported for triggers where `event_source.provider` is `github_oauth`, `github_app`, `github_server`, `webhook`, or `schedule`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.',
      operationId: 'getTrigger',
    },
  })
  .delete('/projects/:project_id/triggers/:trigger_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.deleteTriggerParams,
    response: {
      200: 'TriggerDeleted',
      400: ProjectsModel.deleteTriggerResponse400,
      401: ProjectsModel.deleteTriggerResponse401,
      404: ProjectsModel.deleteTriggerResponse404,
      500: ProjectsModel.deleteTriggerResponse500,
    },
    detail: {
      tags: ['Trigger'],
      summary: 'Delete trigger',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nDelete a trigger. Currently only supported for triggers where `event_source.provider` is `github_oauth`, `github_app`, `github_server`, `webhook`, or `schedule`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.',
      operationId: 'deleteTrigger',
    },
  })
  .patch('/projects/:project_id/triggers/:trigger_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.updateTriggerParams,
    body: 'UpdateTriggerRequest',
    response: {
      200: 'Trigger',
      400: ProjectsModel.updateTriggerResponse400,
      401: ProjectsModel.updateTriggerResponse401,
      404: ProjectsModel.updateTriggerResponse404,
      500: ProjectsModel.updateTriggerResponse500,
    },
    detail: {
      tags: ['Trigger'],
      summary: 'Update trigger',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nUpdate a trigger. Currently only supported for triggers where `event_source.provider` is `github_oauth`, `github_app`, `github_server`, `webhook`, or `schedule`. [Share feedback](https://circleci.canny.io/cloud-feature-requests/p/project-administration-apis) about our Project Administration APIs.',
      operationId: 'updateTrigger',
    },
  })
  .post('/projects/:project_id/rollback', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.rollbackProjectParams,
    body: 'RollbackProjectRequest',
    response: {
      202: 'RollbackProjectResponse',
      400: ProjectsModel.rollbackProjectResponse400,
      404: ProjectsModel.rollbackProjectResponse404,
      409: ProjectsModel.rollbackProjectResponse409,
      500: ProjectsModel.rollbackProjectResponse500,
    },
    detail: {
      tags: ['Rollback'],
      summary: 'Rollback a project',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nPerforms a rollback operation by triggering a rollback pipeline.',
      operationId: 'rollbackProject',
    },
  })
