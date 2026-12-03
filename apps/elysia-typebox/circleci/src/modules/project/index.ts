import { Elysia } from 'elysia'
import {
  PipelineNotTriggeredResponseSchema,
  PipelineTriggeredResponseSchema,
  ProjectSettingsSchema,
  TriggerPipelineRequestSchema,
} from '../../components/schemas'
import { ProjectModel } from './model'

export const project = new Elysia()
  .model({
    PipelineNotTriggeredResponse: PipelineNotTriggeredResponseSchema,
    PipelineTriggeredResponse: PipelineTriggeredResponseSchema,
    ProjectSettings: ProjectSettingsSchema,
    TriggerPipelineRequest: TriggerPipelineRequestSchema,
  })
  .get('/project/:project-slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.getProjectBySlugParams,
    response: {
      200: ProjectModel.getProjectBySlugResponse200,
      default: ProjectModel.getProjectBySlugResponsedefault,
    },
    detail: {
      tags: ['Project'],
      summary: 'Get a project',
      description: 'Retrieves a project by project slug.',
      operationId: 'getProjectBySlug',
    },
  })
  .delete('/project/:project-slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.deleteProjectBySlugParams,
    response: {
      200: ProjectModel.deleteProjectBySlugResponse200,
      default: ProjectModel.deleteProjectBySlugResponsedefault,
    },
    detail: {
      tags: ['Project'],
      summary: 'Delete a project',
      description: 'Deletes a project by project slug',
      operationId: 'deleteProjectBySlug',
    },
  })
  .get('/project/:project-slug/checkout-key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.listCheckoutKeysParams,
    query: ProjectModel.listCheckoutKeysQuery,
    response: {
      200: ProjectModel.listCheckoutKeysResponse200,
      default: ProjectModel.listCheckoutKeysResponsedefault,
    },
    detail: {
      tags: ['Project'],
      summary: 'Get all checkout keys',
      description: 'Returns a sequence of checkout keys for `:project`.',
      operationId: 'listCheckoutKeys',
    },
  })
  .post('/project/:project-slug/checkout-key', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.createCheckoutKeyParams,
    body: ProjectModel.createCheckoutKeyBody,
    response: {
      201: ProjectModel.createCheckoutKeyResponse201,
      default: ProjectModel.createCheckoutKeyResponsedefault,
    },
    detail: {
      tags: ['Project'],
      summary: 'Create a new checkout key',
      description:
        'Not available to projects that use GitLab or GitHub App. Creates a new checkout key. This API request is only usable with a user API token.\n                           Please ensure that you have authorized your account with GitHub before creating user keys.\n                           This is necessary to give CircleCI the permission to create a user key associated with\n                           your GitHub user account. You can find this page by visiting Project Settings > Checkout SSH Keys',
      operationId: 'createCheckoutKey',
    },
  })
  .get('/project/:project-slug/checkout-key/:fingerprint', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.getCheckoutKeyParams,
    response: {
      200: ProjectModel.getCheckoutKeyResponse200,
      default: ProjectModel.getCheckoutKeyResponsedefault,
    },
    detail: {
      tags: ['Project'],
      summary: 'Get a checkout key',
      description:
        'Returns an individual checkout key via md5 or sha256 fingerprint. sha256 keys should be url-encoded.',
      operationId: 'getCheckoutKey',
    },
  })
  .delete('/project/:project-slug/checkout-key/:fingerprint', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.deleteCheckoutKeyParams,
    response: {
      200: ProjectModel.deleteCheckoutKeyResponse200,
      default: ProjectModel.deleteCheckoutKeyResponsedefault,
    },
    detail: {
      tags: ['Project'],
      summary: 'Delete a checkout key',
      description:
        'Deletes the checkout key via md5 or sha256 fingerprint. sha256 keys should be url-encoded.',
      operationId: 'deleteCheckoutKey',
    },
  })
  .get('/project/:project-slug/envvar', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.listEnvVarsParams,
    response: {
      200: ProjectModel.listEnvVarsResponse200,
      default: ProjectModel.listEnvVarsResponsedefault,
    },
    detail: {
      tags: ['Project'],
      summary: 'List all environment variables',
      description:
        "Returns four 'x' characters, in addition to the last four ASCII characters of the value, consistent with the display of environment variable values on the CircleCI website.",
      operationId: 'listEnvVars',
    },
  })
  .post('/project/:project-slug/envvar', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.createEnvVarParams,
    body: ProjectModel.createEnvVarBody,
    response: {
      201: ProjectModel.createEnvVarResponse201,
      default: ProjectModel.createEnvVarResponsedefault,
    },
    detail: {
      tags: ['Project'],
      summary: 'Create an environment variable',
      description: 'Creates a new environment variable.',
      operationId: 'createEnvVar',
    },
  })
  .get('/project/:project-slug/envvar/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.getEnvVarParams,
    response: {
      200: ProjectModel.getEnvVarResponse200,
      default: ProjectModel.getEnvVarResponsedefault,
    },
    detail: {
      tags: ['Project'],
      summary: 'Get a masked environment variable',
      description: 'Returns the masked value of environment variable :name.',
      operationId: 'getEnvVar',
    },
  })
  .delete('/project/:project-slug/envvar/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.deleteEnvVarParams,
    response: {
      200: ProjectModel.deleteEnvVarResponse200,
      default: ProjectModel.deleteEnvVarResponsedefault,
    },
    detail: {
      tags: ['Project'],
      summary: 'Delete an environment variable',
      description: 'Deletes the environment variable named :name.',
      operationId: 'deleteEnvVar',
    },
  })
  .post('/project/:project-slug/job/:job-number/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.cancelJobByJobNumberParams,
    response: {
      200: ProjectModel.cancelJobByJobNumberResponse200,
      default: ProjectModel.cancelJobByJobNumberResponsedefault,
    },
    detail: {
      tags: ['Job'],
      summary: 'Cancel job by job number',
      description: 'Cancel job with a given job number.',
      operationId: 'cancelJobByJobNumber',
    },
  })
  .get('/project/:project-slug/pipeline', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.listPipelinesForProjectParams,
    query: ProjectModel.listPipelinesForProjectQuery,
    response: {
      200: ProjectModel.listPipelinesForProjectResponse200,
      default: ProjectModel.listPipelinesForProjectResponsedefault,
    },
    detail: {
      tags: ['Pipeline'],
      summary: 'Get all pipelines',
      description: 'Returns all pipelines for this project.',
      operationId: 'listPipelinesForProject',
    },
  })
  .post('/project/:project-slug/pipeline', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.triggerPipelineParams,
    body: ProjectModel.triggerPipelineBody,
    response: {
      201: ProjectModel.triggerPipelineResponse201,
      default: ProjectModel.triggerPipelineResponsedefault,
    },
    detail: {
      tags: ['Pipeline'],
      summary: 'Trigger a new pipeline',
      description:
        '**[This endpoint is superseded by the [new Trigger Pipeline API](#tag/Pipeline/operation/triggerPipelineRun), which supports all organization and pipeline types except GitLab.]** Triggers a new pipeline on the project. Does not support triggering pipelines integrated with GitLab or GitHub App.',
      operationId: 'triggerPipeline',
    },
  })
  .get('/project/:project-slug/pipeline/mine', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.listMyPipelinesParams,
    query: ProjectModel.listMyPipelinesQuery,
    response: {
      200: ProjectModel.listMyPipelinesResponse200,
      default: ProjectModel.listMyPipelinesResponsedefault,
    },
    detail: {
      tags: ['Pipeline'],
      summary: 'Get your pipelines',
      description: 'Returns a sequence of all pipelines for this project triggered by the user.',
      operationId: 'listMyPipelines',
    },
  })
  .get('/project/:project-slug/pipeline/:pipeline-number', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.getPipelineByNumberParams,
    response: {
      200: ProjectModel.getPipelineByNumberResponse200,
      default: ProjectModel.getPipelineByNumberResponsedefault,
    },
    detail: {
      tags: ['Pipeline'],
      summary: 'Get a pipeline by pipeline number',
      description: 'Returns a pipeline by the pipeline number.',
      operationId: 'getPipelineByNumber',
    },
  })
  .get('/project/:project-slug/schedule', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.listSchedulesForProjectParams,
    query: ProjectModel.listSchedulesForProjectQuery,
    response: {
      200: ProjectModel.listSchedulesForProjectResponse200,
      default: ProjectModel.listSchedulesForProjectResponsedefault,
    },
    detail: {
      tags: ['Schedule'],
      summary: 'List schedule triggers',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nFor a given project, returns all schedules associated with GitHub OAuth or Bitbucket Cloud pipeline definitions. Does not return schedule triggers associated with GitHub App pipelines. To fetch schedule triggers associated with GitHub App pipelines, use the [List pipeline definition triggers](https://circleci.com/docs/api/v2/index.html#tag/Trigger/operation/listPipelineDefinitionTriggers) endpoint.',
      operationId: 'listSchedulesForProject',
    },
  })
  .post('/project/:project-slug/schedule', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.createScheduleParams,
    body: ProjectModel.createScheduleBody,
    response: {
      201: ProjectModel.createScheduleResponse201,
      default: ProjectModel.createScheduleResponsedefault,
    },
    detail: {
      tags: ['Schedule'],
      summary: 'Create a schedule',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nCreates a schedule and returns the created schedule. Available only on organizations of type `bitbucket` and `github`, and for the latter will exclusively create schedule triggers associated with the GitHub OAuth pipeline definition. For projects of type `circleci`, or to create schedule triggers for GitHub App pipeline definitions, use the [Create trigger](https://circleci.com/docs/api/v2/index.html#tag/Trigger/operation/createTrigger) endpoint.',
      operationId: 'createSchedule',
    },
  })
  .get('/project/:provider/:organization/:project/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.getProjectSettingsParams,
    response: {
      200: 'ProjectSettings',
      401: ProjectModel.getProjectSettingsResponse401,
      403: ProjectModel.getProjectSettingsResponse403,
      404: ProjectModel.getProjectSettingsResponse404,
      429: ProjectModel.getProjectSettingsResponse429,
      500: ProjectModel.getProjectSettingsResponse500,
    },
    detail: {
      tags: ['Project'],
      summary: 'Get project settings',
      description:
        'Returns a list of the advanced settings for a CircleCI project, whether enabled (true) or not (false).',
      operationId: 'getProjectSettings',
    },
  })
  .patch('/project/:provider/:organization/:project/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.patchProjectSettingsParams,
    body: 'ProjectSettings',
    response: {
      200: 'ProjectSettings',
      400: ProjectModel.patchProjectSettingsResponse400,
      401: ProjectModel.patchProjectSettingsResponse401,
      403: ProjectModel.patchProjectSettingsResponse403,
      404: ProjectModel.patchProjectSettingsResponse404,
      429: ProjectModel.patchProjectSettingsResponse429,
      500: ProjectModel.patchProjectSettingsResponse500,
    },
    detail: {
      tags: ['Project'],
      summary: 'Update project settings',
      description: 'Updates one or more of the advanced settings for a CircleCI project.',
      operationId: 'patchProjectSettings',
    },
  })
  .post('/project/:provider/:organization/:project/pipeline/run', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.triggerPipelineRunParams,
    body: 'TriggerPipelineRequest',
    response: {
      200: 'PipelineNotTriggeredResponse',
      201: 'PipelineTriggeredResponse',
      400: ProjectModel.triggerPipelineRunResponse400,
      401: ProjectModel.triggerPipelineRunResponse401,
      404: ProjectModel.triggerPipelineRunResponse404,
    },
    detail: {
      tags: ['Pipeline'],
      summary: '[Recommended] Trigger a new pipeline',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server. To trigger a pipeline on Server, use [Trigger a new pipeline](https://circleci.com/docs/api/v2/index.html#tag/Pipeline/operation/triggerPipeline).\n\nTrigger a pipeline given a pipeline definition ID. Currently only supported for pipeline definitions where `config_source.provider` is `github_app`, `github_server`, `github_oauth`, or `bitbucket_oauth`.\n\nThe slash-separated project slug is shown in Project Settings > Overview.\n\nDepending on the organization type, the project slug may have a human-readable format (`vcs_type/org_name/project_name`)\nor be an opaque string (e.g. `circleci/43G3lM5RtfFE7v5sa4nWAU/44n9wujWcTnVZ2b5S8Fnat`).',
      operationId: 'triggerPipelineRun',
    },
  })
