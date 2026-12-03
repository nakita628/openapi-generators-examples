import { Elysia } from 'elysia'
import { OidcModel } from './model'

export const oidc = new Elysia().get('/oidc/signing_status', () => { throw new Error('Not implemented') }, {
  response: { 200: OidcModel.getOidcSigningStatusResponse200 },
  detail: {
    tags: ['oidc'],
    summary: 'what signs OIDC tokens and the keys the JWKS serves (ee only, superadmin)',
    operationId: 'getOidcSigningStatus',
  },
})
