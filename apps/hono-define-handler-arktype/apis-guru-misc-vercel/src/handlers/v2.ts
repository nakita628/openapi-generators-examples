import { Hono } from 'hono'
import {
  deleteV2AliasesAliasIdHandler,
  getV2DeploymentsIdOrUrlEventsHandler,
  getV2DeploymentsIdAliasesHandler,
  postV2DeploymentsIdAliasesHandler,
  postV2DomainsDomainRecordsHandler,
  deleteV2DomainsDomainRecordsRecordIdHandler,
  postV2FilesHandler,
  getV2IntegrationsLogDrainsHandler,
  postV2IntegrationsLogDrainsHandler,
  deleteV2SecretsIdOrNameHandler,
  postV2SecretsNameHandler,
  patchV2SecretsNameHandler,
  getV2TeamsHandler,
  getV2TeamsTeamIdHandler,
  patchV2TeamsTeamIdHandler,
  getV2TeamsTeamIdMembersHandler,
  getV2UserHandler,
} from '../routes'

export const v2Handler = new Hono()
  .delete(
    '/v2/aliases/:aliasId',
    deleteV2AliasesAliasIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/deployments/:idOrUrl/events',
    getV2DeploymentsIdOrUrlEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/deployments/:id/aliases',
    getV2DeploymentsIdAliasesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/deployments/:id/aliases',
    postV2DeploymentsIdAliasesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/domains/:domain/records',
    postV2DomainsDomainRecordsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/domains/:domain/records/:recordId',
    deleteV2DomainsDomainRecordsRecordIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/files',
    postV2FilesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/integrations/log-drains',
    getV2IntegrationsLogDrainsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/integrations/log-drains',
    postV2IntegrationsLogDrainsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/secrets/:idOrName',
    deleteV2SecretsIdOrNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/secrets/:name',
    postV2SecretsNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/secrets/:name',
    patchV2SecretsNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/teams',
    getV2TeamsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/teams/:teamId',
    getV2TeamsTeamIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/teams/:teamId',
    patchV2TeamsTeamIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/teams/:teamId/members',
    getV2TeamsTeamIdMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user',
    getV2UserHandler(async (c) => { throw new Error('Not implemented') }),
  )
