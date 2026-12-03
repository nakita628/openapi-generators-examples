import { Elysia } from 'elysia'
import { PreviewModel } from './model'

export const preview = new Elysia()
  .get('/preview/:signedPreviewToken/public', ({ params }) => { throw new Error('Not implemented') }, {
    params: PreviewModel.isSandboxPublicParams,
    response: { 200: PreviewModel.isSandboxPublicResponse200 },
    detail: {
      tags: ['preview'],
      summary: 'Check if sandbox is public',
      operationId: 'isSandboxPublic',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/preview/:signedPreviewToken/validate/:authToken', ({ params }) => { throw new Error('Not implemented') }, {
    params: PreviewModel.isValidAuthTokenParams,
    response: { 200: PreviewModel.isValidAuthTokenResponse200 },
    detail: {
      tags: ['preview'],
      summary: 'Check if sandbox auth token is valid',
      operationId: 'isValidAuthToken',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/preview/:signedPreviewToken/access', ({ params }) => { throw new Error('Not implemented') }, {
    params: PreviewModel.hasSandboxAccessParams,
    response: { 200: PreviewModel.hasSandboxAccessResponse200 },
    detail: {
      tags: ['preview'],
      summary: 'Check if user has access to the sandbox',
      operationId: 'hasSandboxAccess',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/preview/:signedPreviewToken/:port/sandbox-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PreviewModel.getSandboxIdFromSignedPreviewUrlTokenParams,
    response: { 200: PreviewModel.getSandboxIdFromSignedPreviewUrlTokenResponse200 },
    detail: {
      tags: ['preview'],
      summary: 'Get sandbox ID from signed preview URL token',
      operationId: 'getSandboxIdFromSignedPreviewUrlToken',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
