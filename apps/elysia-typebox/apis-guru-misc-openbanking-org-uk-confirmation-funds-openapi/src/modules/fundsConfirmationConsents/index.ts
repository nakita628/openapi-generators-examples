import { Elysia, t } from 'elysia'
import { OBFundsConfirmationConsent1Schema } from '../../components/schemas'
import { FundsConfirmationConsentsModel } from './model'

export const fundsConfirmationConsents = new Elysia()
  .model({ OBFundsConfirmationConsent1: OBFundsConfirmationConsent1Schema })
  .post('/funds-confirmation-consents', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: FundsConfirmationConsentsModel.CreateFundsConfirmationConsentsHeaders,
    body: 'OBFundsConfirmationConsent1',
    response: {
      201: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      406: t.Void(),
      415: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Funds Confirmations'],
      summary: 'Create Funds Confirmation Consent',
      operationId: 'CreateFundsConfirmationConsents',
      security: [{ TPPOAuth2Security: ['fundsconfirmations'] }],
    },
  })
  .get('/funds-confirmation-consents/:ConsentId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: FundsConfirmationConsentsModel.GetFundsConfirmationConsentsConsentIdParams,
    headers: FundsConfirmationConsentsModel.GetFundsConfirmationConsentsConsentIdHeaders,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      406: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Funds Confirmations'],
      summary: 'Get Funds Confirmation Consent',
      operationId: 'GetFundsConfirmationConsentsConsentId',
      security: [{ TPPOAuth2Security: ['fundsconfirmations'] }],
    },
  })
  .delete('/funds-confirmation-consents/:ConsentId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: FundsConfirmationConsentsModel.DeleteFundsConfirmationConsentsConsentIdParams,
    headers: FundsConfirmationConsentsModel.DeleteFundsConfirmationConsentsConsentIdHeaders,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      406: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Funds Confirmations'],
      summary: 'Delete Funds Confirmation Consent',
      operationId: 'DeleteFundsConfirmationConsentsConsentId',
      security: [{ TPPOAuth2Security: ['fundsconfirmations'] }],
    },
  })
