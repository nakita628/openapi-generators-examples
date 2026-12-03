import { Elysia, t } from 'elysia'
import { TeamsModel } from './model'

export const teams = new Elysia()
  .get('/teams/:organization_id_or_slug/:team_id_or_slug', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.getTeamParams,
    query: TeamsModel.getTeamQuery,
    response: { 200: TeamsModel.getTeamResponse200, 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Teams'],
      summary: 'Retrieve a Team',
      description: 'Return details on an individual team.',
      operationId: 'getTeam',
      security: [{ auth_token: ['team:admin', 'team:read', 'team:write'] }],
    },
  })
  .put('/teams/:organization_id_or_slug/:team_id_or_slug', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.updateTeamParams,
    body: TeamsModel.updateTeamBody,
    response: {
      200: TeamsModel.updateTeamResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Teams'],
      summary: 'Update a Team',
      description: 'Update various attributes and configurable settings for the given\nteam.',
      operationId: 'updateTeam',
      security: [{ auth_token: ['team:admin', 'team:write'] }],
    },
  })
  .delete('/teams/:organization_id_or_slug/:team_id_or_slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.deleteTeamParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Teams'],
      summary: 'Delete a Team',
      description:
        'Schedules a team for deletion.\n\n**Note:** Deletion happens asynchronously and therefore is not\nimmediate. Teams will have their slug released while waiting for deletion.',
      operationId: 'deleteTeam',
      security: [{ auth_token: ['team:admin'] }],
    },
  })
  .post(
    '/teams/:organization_id_or_slug/:team_id_or_slug/external-teams',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: TeamsModel.createTeamExternalTeamParams,
      body: TeamsModel.createTeamExternalTeamBody,
      response: {
        200: TeamsModel.createTeamExternalTeamResponse200,
        201: TeamsModel.createTeamExternalTeamResponse201,
        400: t.Void(),
        403: t.Void(),
      },
      detail: {
        tags: ['Integrations'],
        summary: 'Create an External Team',
        description: 'Link a team from an external provider to a Sentry team.',
        operationId: 'createTeamExternalTeam',
        security: [{ auth_token: ['team:admin', 'team:write'] }],
      },
    },
  )
  .put(
    '/teams/:organization_id_or_slug/:team_id_or_slug/external-teams/:external_team_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: TeamsModel.updateTeamExternalTeamParams,
      body: TeamsModel.updateTeamExternalTeamBody,
      response: { 200: TeamsModel.updateTeamExternalTeamResponse200, 400: t.Void(), 403: t.Void() },
      detail: {
        tags: ['Integrations'],
        summary: 'Update an External Team',
        description:
          'Update a team in an external provider that is currently linked to a Sentry team.',
        operationId: 'updateTeamExternalTeam',
        security: [{ auth_token: ['team:admin', 'team:write'] }],
      },
    },
  )
  .delete(
    '/teams/:organization_id_or_slug/:team_id_or_slug/external-teams/:external_team_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: TeamsModel.deleteTeamExternalTeamParams,
      response: { 204: t.Void(), 400: t.Void(), 403: t.Void() },
      detail: {
        tags: ['Integrations'],
        summary: 'Delete an External Team',
        description: 'Delete the link between a team from an external provider and a Sentry team.',
        operationId: 'deleteTeamExternalTeam',
        security: [{ auth_token: ['team:admin'] }],
      },
    },
  )
  .get('/teams/:organization_id_or_slug/:team_id_or_slug/members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.listTeamMembersParams,
    query: TeamsModel.listTeamMembersQuery,
    response: { 200: TeamsModel.listTeamMembersResponse200, 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Teams'],
      summary: "List a Team's Members",
      description:
        'List all members on a team.\n\nThe response will not include members with pending invites.',
      operationId: 'listTeamMembers',
      security: [{ auth_token: ['team:admin', 'team:read', 'team:write'] }],
    },
  })
  .get('/teams/:organization_id_or_slug/:team_id_or_slug/projects', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.listTeamProjectsParams,
    query: TeamsModel.listTeamProjectsQuery,
    response: {
      200: TeamsModel.listTeamProjectsResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Teams'],
      summary: "List a Team's Projects",
      description: 'Return a list of projects bound to a team.',
      operationId: 'listTeamProjects',
      security: [{ auth_token: ['project:admin', 'project:read', 'project:write'] }],
    },
  })
  .post('/teams/:organization_id_or_slug/:team_id_or_slug/projects', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.createTeamProjectParams,
    body: TeamsModel.createTeamProjectBody,
    response: {
      201: TeamsModel.createTeamProjectResponse201,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['Projects'],
      summary: 'Create a New Project',
      description:
        'Create a new project bound to a team.\n\n        Note: If your organization has disabled member project creation, the `org:write` scope or the Team Admin role on the team is required.\n        ',
      operationId: 'createTeamProject',
      security: [{ auth_token: ['project:admin', 'project:write'] }],
    },
  })
