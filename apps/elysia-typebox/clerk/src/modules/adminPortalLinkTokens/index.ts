import { Elysia } from 'elysia'
import { AdminPortalLinkTokensModel } from './model'

export const adminPortalLinkTokens = new Elysia()
  .post('/admin_portal_link_tokens', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminPortalLinkTokensModel.createAdminPortalLinkTokenBody,
    response: {
      201: AdminPortalLinkTokensModel.createAdminPortalLinkTokenResponse201,
      400: AdminPortalLinkTokensModel.createAdminPortalLinkTokenResponse400,
      401: AdminPortalLinkTokensModel.createAdminPortalLinkTokenResponse401,
      403: AdminPortalLinkTokensModel.createAdminPortalLinkTokenResponse403,
      409: AdminPortalLinkTokensModel.createAdminPortalLinkTokenResponse409,
    },
    detail: {
      tags: ['Admin Portal Link Tokens'],
      summary: 'Create an Admin Portal Link Token',
      operationId: 'createAdminPortalLinkToken',
    },
  })
  .post('/admin_portal_link_tokens/:adminPortalLinkTokenID/revoke', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminPortalLinkTokensModel.revokeAdminPortalLinkTokenParams,
    body: AdminPortalLinkTokensModel.revokeAdminPortalLinkTokenBody,
    response: {
      200: AdminPortalLinkTokensModel.revokeAdminPortalLinkTokenResponse200,
      400: AdminPortalLinkTokensModel.revokeAdminPortalLinkTokenResponse400,
      401: AdminPortalLinkTokensModel.revokeAdminPortalLinkTokenResponse401,
      403: AdminPortalLinkTokensModel.revokeAdminPortalLinkTokenResponse403,
      404: AdminPortalLinkTokensModel.revokeAdminPortalLinkTokenResponse404,
    },
    detail: {
      tags: ['Admin Portal Link Tokens'],
      summary: 'Revoke an Admin Portal Link Token',
      operationId: 'revokeAdminPortalLinkToken',
    },
  })
