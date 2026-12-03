import { Elysia, t } from 'elysia'
import {
  AuthUserSchema,
  AuthUserLimitedSchema,
  PaginationSchema,
  TeamSchema,
  TeamLimitedSchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    AuthUser: AuthUserSchema,
    AuthUserLimited: AuthUserLimitedSchema,
    Pagination: PaginationSchema,
    Team: TeamSchema,
    TeamLimited: TeamLimitedSchema,
  })
  .delete('/v2/aliases/:aliasId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteAliasParams,
    query: V2Model.deleteAliasQuery,
    response: { 200: V2Model.deleteAliasResponse200, 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['aliases'],
      summary: 'Delete an Alias',
      description: 'Delete an Alias with the specified ID.',
      operationId: 'deleteAlias',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v2/deployments/:idOrUrl/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getDeploymentEventsParams,
    query: V2Model.getDeploymentEventsQuery,
    response: {
      200: V2Model.getDeploymentEventsResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['deployments'],
      summary: 'Get deployment events',
      description:
        'Get the build logs of a deployment by deployment ID and build ID. It can work as an infinite stream of logs or as a JSON endpoint depending on the input parameters.',
      operationId: 'getDeploymentEvents',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v2/deployments/:idOrUrl/aliases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.listDeploymentAliasesParams,
    query: V2Model.listDeploymentAliasesQuery,
    response: {
      200: V2Model.listDeploymentAliasesResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['aliases'],
      summary: 'List Deployment Aliases',
      description:
        'Retrieves all Aliases for the Deployment with the given ID. The authenticated User must own the deployment.',
      operationId: 'listDeploymentAliases',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v2/deployments/:idOrUrl/aliases', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.assignAliasParams,
    query: V2Model.assignAliasQuery,
    body: V2Model.assignAliasBody,
    response: {
      200: V2Model.assignAliasResponse200,
      400: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['aliases'],
      summary: 'Assign an Alias',
      description:
        'Creates a new alias for the deployment with the given deployment ID. The authenticated user must own this deployment. If the desired alias is already assigned to another deployment, then it will be removed from the old deployment and assigned to the new one.',
      operationId: 'assignAlias',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v2/domains/:domain/records', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.createRecordParams,
    query: V2Model.createRecordQuery,
    body: V2Model.createRecordBody,
    response: {
      200: V2Model.createRecordResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['dns'],
      summary: 'Create a DNS record',
      description: 'Creates a DNS record for a domain.',
      operationId: 'createRecord',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v2/domains/:domain/records/:recordId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.removeRecordParams,
    query: V2Model.removeRecordQuery,
    response: {
      200: V2Model.removeRecordResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['dns'],
      summary: 'Delete a DNS record',
      description: 'Removes an existing DNS record from a domain name.',
      operationId: 'removeRecord',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v2/files', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.uploadFileQuery,
    headers: V2Model.uploadFileHeaders,
    response: { 200: V2Model.uploadFileResponse200, 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['deployments'],
      summary: 'Upload Deployment Files',
      description:
        "Before you create a deployment you need to upload the required files for that deployment. To do it, you need to first upload each file to this endpoint. Once that's completed, you can create a new deployment with the uploaded files. The file content must be placed inside the body of the request. In the case of a successful response you'll receive a status code 200 with an empty body.",
      operationId: 'uploadFile',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v2/integrations/log-drains', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getIntegrationLogDrainsQuery,
    response: { 200: V2Model.getIntegrationLogDrainsResponse200, 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['logDrains'],
      summary: 'Retrieves a list of Integration log drains',
      description:
        'Retrieves a list of all Integration log drains that are defined for the authorized account. When using an OAuth2 token, the list is limited to log drains created by the authenticated integration.',
      operationId: 'getIntegrationLogDrains',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v2/integrations/log-drains', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.createLogDrainQuery,
    body: V2Model.createLogDrainBody,
    response: { 200: V2Model.createLogDrainResponse200, 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['logDrains'],
      summary: 'Creates a new Integration Log Drain',
      description:
        'Creates an Integration log drain. This endpoint must be called with an OAuth2 client (integration), since log drains are tied to integrations. If it is called with a different token type it will produce a 400 error.',
      operationId: 'createLogDrain',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v2/secrets/:idOrName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteSecretParams,
    query: V2Model.deleteSecretQuery,
    response: { 200: V2Model.deleteSecretResponse200, 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['secrets'],
      summary: 'Delete a secret',
      description: "This deletes the user's secret defined in the URL.",
      operationId: 'deleteSecret',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v2/secrets/:idOrName', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.createSecretParams,
    query: V2Model.createSecretQuery,
    body: V2Model.createSecretBody,
    response: { 200: V2Model.createSecretResponse200, 400: t.Void(), 402: t.Void(), 403: t.Void() },
    detail: {
      tags: ['secrets'],
      summary: 'Create a new secret',
      description: 'Allows to create a new secret.',
      operationId: 'createSecret',
      security: [{ bearerToken: [] }],
    },
  })
  .patch('/v2/secrets/:idOrName', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.renameSecretParams,
    query: V2Model.renameSecretQuery,
    body: V2Model.renameSecretBody,
    response: { 200: V2Model.renameSecretResponse200, 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['secrets'],
      summary: 'Change secret name',
      description:
        "Enables to edit the name of a user's secret. The name has to be unique to that user's secrets.",
      operationId: 'renameSecret',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v2/teams', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getTeamsQuery,
    response: { 200: V2Model.getTeamsResponse200, 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['teams'],
      summary: 'List all teams',
      description: 'Get a paginated list of all the Teams the authenticated User is a member of.',
      operationId: 'getTeams',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v2/teams/:teamId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getTeamParams,
    query: V2Model.getTeamQuery,
    response: { 200: 'Team', 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['teams'],
      summary: 'Get a Team',
      description: 'Get information for the Team specified by the `teamId` parameter.',
      operationId: 'getTeam',
      security: [{ bearerToken: [] }],
    },
  })
  .patch('/v2/teams/:teamId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.patchTeamParams,
    body: V2Model.patchTeamBody,
    response: { 200: 'Team', 400: t.Void(), 402: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['teams'],
      summary: 'Update a Team',
      description:
        'Update the information of a Team specified by the `teamId` parameter. The request body should contain the information that will be updated on the Team.',
      operationId: 'patchTeam',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v2/teams/:teamId/members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getTeamMembersParams,
    query: V2Model.getTeamMembersQuery,
    response: {
      200: V2Model.getTeamMembersResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['teams'],
      summary: 'List team members',
      description: 'Get a paginated list of team members for the provided team.',
      operationId: 'getTeamMembers',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v2/user', () => { throw new Error('Not implemented') }, {
    response: { 200: V2Model.getAuthUserResponse200, 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['user'],
      summary: 'Get the User',
      description: 'Retrieves information related to the currently authenticated User.',
      operationId: 'getAuthUser',
      security: [{ bearerToken: [] }],
    },
  })
