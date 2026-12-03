import { Hono } from 'hono'
import {
  getV1DeploymentsDeploymentIdChecksHandler,
  postV1DeploymentsDeploymentIdChecksHandler,
  getV1DeploymentsDeploymentIdChecksCheckIdHandler,
  patchV1DeploymentsDeploymentIdChecksCheckIdHandler,
  postV1DeploymentsDeploymentIdChecksCheckIdRerequestHandler,
  patchV1DomainsRecordsRecordIdHandler,
  getV1IntegrationsConfigurationIdHandler,
  deleteV1IntegrationsConfigurationIdHandler,
  getV1IntegrationsConfigurationsHandler,
  getV1IntegrationsGitNamespacesHandler,
  deleteV1IntegrationsLogDrainsIdHandler,
  getV1IntegrationsSearchRepoHandler,
  getV1LogDrainsHandler,
  postV1LogDrainsHandler,
  getV1LogDrainsIdHandler,
  deleteV1LogDrainsIdHandler,
  getV1ProjectsIdOrNameEnvIdHandler,
  postV1TeamsHandler,
  deleteV1TeamsTeamIdHandler,
  deleteV1TeamsTeamIdInvitesInviteIdHandler,
  postV1TeamsTeamIdMembersHandler,
  postV1TeamsTeamIdMembersTeamsJoinHandler,
  deleteV1TeamsTeamIdMembersUidHandler,
  patchV1TeamsTeamIdMembersUidHandler,
  postV1TeamsTeamIdRequestHandler,
  getV1TeamsTeamIdRequestUserIdHandler,
  deleteV1UserHandler,
  getV1WebhooksHandler,
  postV1WebhooksHandler,
  getV1WebhooksIdHandler,
  deleteV1WebhooksIdHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/deployments/:deploymentId/checks',
    getV1DeploymentsDeploymentIdChecksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/deployments/:deploymentId/checks',
    postV1DeploymentsDeploymentIdChecksHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/deployments/:deploymentId/checks/:checkId',
    getV1DeploymentsDeploymentIdChecksCheckIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/deployments/:deploymentId/checks/:checkId',
    patchV1DeploymentsDeploymentIdChecksCheckIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/deployments/:deploymentId/checks/:checkId/rerequest',
    postV1DeploymentsDeploymentIdChecksCheckIdRerequestHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/domains/records/:recordId',
    patchV1DomainsRecordsRecordIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/integrations/configuration/:id',
    getV1IntegrationsConfigurationIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/integrations/configuration/:id',
    deleteV1IntegrationsConfigurationIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/integrations/configurations',
    getV1IntegrationsConfigurationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/integrations/git-namespaces',
    getV1IntegrationsGitNamespacesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/integrations/log-drains/:id',
    deleteV1IntegrationsLogDrainsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/integrations/search-repo',
    getV1IntegrationsSearchRepoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/log-drains',
    getV1LogDrainsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/log-drains',
    postV1LogDrainsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/log-drains/:id',
    getV1LogDrainsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/log-drains/:id',
    deleteV1LogDrainsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:idOrName/env/:id',
    getV1ProjectsIdOrNameEnvIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/teams',
    postV1TeamsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/teams/:teamId',
    deleteV1TeamsTeamIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/teams/:teamId/invites/:inviteId',
    deleteV1TeamsTeamIdInvitesInviteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/teams/:teamId/members',
    postV1TeamsTeamIdMembersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/teams/:teamId/members/teams/join',
    postV1TeamsTeamIdMembersTeamsJoinHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/teams/:teamId/members/:uid',
    deleteV1TeamsTeamIdMembersUidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/teams/:teamId/members/:uid',
    patchV1TeamsTeamIdMembersUidHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/teams/:teamId/request',
    postV1TeamsTeamIdRequestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/teams/:teamId/request/:userId',
    getV1TeamsTeamIdRequestUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/user',
    deleteV1UserHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/webhooks',
    getV1WebhooksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/webhooks',
    postV1WebhooksHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/webhooks/:id',
    getV1WebhooksIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/webhooks/:id',
    deleteV1WebhooksIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
