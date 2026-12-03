import { Elysia, t } from 'elysia'
import {
  CreationDateTimeSchema,
  ISODateTimeSchema,
  LinksSchema,
  MetaSchema,
  OBError1Schema,
  OBErrorResponse1Schema,
  OBReadConsent1Schema,
  OBReadConsentResponse1Schema,
  OBRisk2Schema,
  StatusUpdateDateTimeSchema,
} from '../../components/schemas'
import { AccountAccessConsentsModel } from './model'

export const accountAccessConsents = new Elysia()
  .model({
    CreationDateTime: CreationDateTimeSchema,
    ISODateTime: ISODateTimeSchema,
    Links: LinksSchema,
    Meta: MetaSchema,
    OBError1: OBError1Schema,
    OBErrorResponse1: OBErrorResponse1Schema,
    OBReadConsent1: OBReadConsent1Schema,
    OBReadConsentResponse1: OBReadConsentResponse1Schema,
    OBRisk2: OBRisk2Schema,
    StatusUpdateDateTime: StatusUpdateDateTimeSchema,
  })
  .post('/account-access-consents', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AccountAccessConsentsModel.CreateAccountAccessConsentsHeaders,
    body: 'OBReadConsent1',
    response: {
      201: 'OBReadConsentResponse1',
      400: 'OBErrorResponse1',
      401: t.Void(),
      403: 'OBErrorResponse1',
      405: t.Void(),
      406: t.Void(),
      415: t.Void(),
      429: t.Void(),
      500: 'OBErrorResponse1',
    },
    detail: {
      tags: ['Account Access'],
      summary: 'Create Account Access Consents',
      operationId: 'CreateAccountAccessConsents',
      security: [{ TPPOAuth2Security: ['accounts'] }],
    },
  })
  .get('/account-access-consents/:ConsentId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AccountAccessConsentsModel.GetAccountAccessConsentsConsentIdParams,
    headers: AccountAccessConsentsModel.GetAccountAccessConsentsConsentIdHeaders,
    response: {
      200: 'OBReadConsentResponse1',
      400: 'OBErrorResponse1',
      401: t.Void(),
      403: 'OBErrorResponse1',
      405: t.Void(),
      406: t.Void(),
      429: t.Void(),
      500: 'OBErrorResponse1',
    },
    detail: {
      tags: ['Account Access'],
      summary: 'Get Account Access Consents',
      operationId: 'GetAccountAccessConsentsConsentId',
      security: [{ TPPOAuth2Security: ['accounts'] }],
    },
  })
  .delete('/account-access-consents/:ConsentId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AccountAccessConsentsModel.DeleteAccountAccessConsentsConsentIdParams,
    headers: AccountAccessConsentsModel.DeleteAccountAccessConsentsConsentIdHeaders,
    response: {
      204: t.Void(),
      400: 'OBErrorResponse1',
      401: t.Void(),
      403: 'OBErrorResponse1',
      405: t.Void(),
      406: t.Void(),
      429: t.Void(),
      500: 'OBErrorResponse1',
    },
    detail: {
      tags: ['Account Access'],
      summary: 'Delete Account Access Consents',
      operationId: 'DeleteAccountAccessConsentsConsentId',
      security: [{ TPPOAuth2Security: ['accounts'] }],
    },
  })
