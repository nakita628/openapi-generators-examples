import { Elysia, t } from 'elysia'
import { CredentialsModel } from './model'

export const credentials = new Elysia()
  .get('/credentials/google-sheets/consent-url', ({ query }) => { throw new Error('Not implemented') }, {
    query: CredentialsModel.sheetsGetConsentUrlQuery,
    response: {
      302: t.Void(),
      400: CredentialsModel.sheetsGetConsentUrlResponse400,
      401: CredentialsModel.sheetsGetConsentUrlResponse401,
      403: CredentialsModel.sheetsGetConsentUrlResponse403,
      404: CredentialsModel.sheetsGetConsentUrlResponse404,
      500: CredentialsModel.sheetsGetConsentUrlResponse500,
    },
    detail: { tags: [], operationId: 'sheets.getConsentUrl', security: [{ Authorization: [] }] },
  })
  .get('/credentials/google-sheets/callback', ({ query }) => { throw new Error('Not implemented') }, {
    query: CredentialsModel.sheetsHandleCallbackQuery,
    response: {
      302: t.Void(),
      400: CredentialsModel.sheetsHandleCallbackResponse400,
      401: CredentialsModel.sheetsHandleCallbackResponse401,
      403: CredentialsModel.sheetsHandleCallbackResponse403,
      404: CredentialsModel.sheetsHandleCallbackResponse404,
      500: CredentialsModel.sheetsHandleCallbackResponse500,
    },
    detail: { tags: [], operationId: 'sheets.handleCallback', security: [{ Authorization: [] }] },
  })
