import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  ObjectSchema,
  PaginatedPipelineVariablesSchema,
  PipelineVariableSchema,
} from '../../components/schemas'
import { TeamsModel } from './model'

export const teams = new Elysia()
  .model({
    Error: ErrorSchema,
    Object: ObjectSchema,
    PaginatedPipelineVariables: PaginatedPipelineVariablesSchema,
    PipelineVariable: PipelineVariableSchema,
  })
  .get('/teams/:username/pipelines_config/variables', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.getPipelineVariablesForTeamParams,
    response: { 200: 'PaginatedPipelineVariables' },
    detail: {
      tags: ['Pipelines'],
      summary: 'List variables for an account',
      description:
        'Find account level variables.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
      operationId: 'getPipelineVariablesForTeam',
      security: [{ oauth2: ['pipeline'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .post('/teams/:username/pipelines_config/variables', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.createPipelineVariableForTeamParams,
    body: 'PipelineVariable',
    response: { 201: 'PipelineVariable', 404: 'Error', 409: 'Error' },
    detail: {
      tags: ['Pipelines'],
      summary: 'Create a variable for a user',
      description:
        'Create an account level variable.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
      operationId: 'createPipelineVariableForTeam',
      security: [{ oauth2: ['pipeline:variable'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get('/teams/:username/pipelines_config/variables/:variable_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.getPipelineVariableForTeamParams,
    response: { 200: 'PipelineVariable', 404: 'Error' },
    detail: {
      tags: ['Pipelines'],
      summary: 'Get a variable for a team',
      description:
        'Retrieve a team level variable.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
      operationId: 'getPipelineVariableForTeam',
      security: [{ oauth2: ['pipeline'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .put('/teams/:username/pipelines_config/variables/:variable_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.updatePipelineVariableForTeamParams,
    body: 'PipelineVariable',
    response: { 200: 'PipelineVariable', 404: 'Error' },
    detail: {
      tags: ['Pipelines'],
      summary: 'Update a variable for a team',
      description:
        'Update a team level variable.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
      operationId: 'updatePipelineVariableForTeam',
      security: [{ oauth2: ['pipeline:variable'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .delete('/teams/:username/pipelines_config/variables/:variable_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.deletePipelineVariableForTeamParams,
    response: { 204: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Pipelines'],
      summary: 'Delete a variable for a team',
      description:
        'Delete a team level variable.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
      operationId: 'deletePipelineVariableForTeam',
      security: [{ oauth2: ['pipeline:variable'] }, { basic: [] }, { api_key: [] }],
    },
  })
