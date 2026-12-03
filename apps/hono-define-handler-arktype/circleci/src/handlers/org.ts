import { Hono } from 'hono'
import {
  getOrgOrgIDOidcCustomClaimsHandler,
  deleteOrgOrgIDOidcCustomClaimsHandler,
  patchOrgOrgIDOidcCustomClaimsHandler,
  getOrgOrgIDProjectProjectIDOidcCustomClaimsHandler,
  deleteOrgOrgIDProjectProjectIDOidcCustomClaimsHandler,
  patchOrgOrgIDProjectProjectIDOidcCustomClaimsHandler,
} from '../routes'

export const orgHandler = new Hono()
  .get(
    '/org/:orgID/oidc-custom-claims',
    getOrgOrgIDOidcCustomClaimsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/org/:orgID/oidc-custom-claims',
    deleteOrgOrgIDOidcCustomClaimsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/org/:orgID/oidc-custom-claims',
    patchOrgOrgIDOidcCustomClaimsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/:orgID/project/:projectID/oidc-custom-claims',
    getOrgOrgIDProjectProjectIDOidcCustomClaimsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/org/:orgID/project/:projectID/oidc-custom-claims',
    deleteOrgOrgIDProjectProjectIDOidcCustomClaimsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/org/:orgID/project/:projectID/oidc-custom-claims',
    patchOrgOrgIDProjectProjectIDOidcCustomClaimsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
