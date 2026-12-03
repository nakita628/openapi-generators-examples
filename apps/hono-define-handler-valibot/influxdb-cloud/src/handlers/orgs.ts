import { Hono } from 'hono'
import {
  getOrgsHandler,
  postOrgsHandler,
  getOrgsOrgIDHandler,
  deleteOrgsOrgIDHandler,
  patchOrgsOrgIDHandler,
  getOrgsOrgIDSecretsHandler,
  patchOrgsOrgIDSecretsHandler,
  getOrgsOrgIDMembersHandler,
  postOrgsOrgIDMembersHandler,
  deleteOrgsOrgIDMembersUserIDHandler,
  getOrgsOrgIDOwnersHandler,
  postOrgsOrgIDOwnersHandler,
  deleteOrgsOrgIDOwnersUserIDHandler,
  postOrgsOrgIDSecretsDeleteHandler,
  deleteOrgsOrgIDSecretsSecretIDHandler,
  getOrgsOrgIDLimitsHandler,
  getOrgsOrgIDUsageHandler,
} from '../routes'

export const orgsHandler = new Hono()
  .get(
    '/orgs',
    getOrgsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orgs',
    postOrgsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:orgID',
    getOrgsOrgIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/orgs/:orgID',
    deleteOrgsOrgIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/orgs/:orgID',
    patchOrgsOrgIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:orgID/secrets',
    getOrgsOrgIDSecretsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/orgs/:orgID/secrets',
    patchOrgsOrgIDSecretsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:orgID/members',
    getOrgsOrgIDMembersHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orgs/:orgID/members',
    postOrgsOrgIDMembersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/orgs/:orgID/members/:userID',
    deleteOrgsOrgIDMembersUserIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:orgID/owners',
    getOrgsOrgIDOwnersHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orgs/:orgID/owners',
    postOrgsOrgIDOwnersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/orgs/:orgID/owners/:userID',
    deleteOrgsOrgIDOwnersUserIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orgs/:orgID/secrets/delete',
    postOrgsOrgIDSecretsDeleteHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/orgs/:orgID/secrets/:secretID',
    deleteOrgsOrgIDSecretsSecretIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:orgID/limits',
    getOrgsOrgIDLimitsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orgs/:orgID/usage',
    getOrgsOrgIDUsageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
