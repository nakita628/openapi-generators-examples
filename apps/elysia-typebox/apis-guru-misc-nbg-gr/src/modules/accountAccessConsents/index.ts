import { Elysia, t } from 'elysia'
import {
  ErrorCodeSchema,
  LinksSchema,
  MetaSchema,
  OBError1Schema,
  OBErrorResponse1Schema,
  OBExternalPermissions1CodeSchema,
  OBExternalRequestStatus1CodeSchema,
  OBReadConsent1Schema,
  OBReadConsentResponse1Schema,
  OBReadData1Schema,
  OBReadDataConsentResponse1Schema,
  OBRisk2Schema,
} from '../../components/schemas'
import { AccountAccessConsentsModel } from './model'

export const accountAccessConsents = new Elysia()
  .model({
    ErrorCode: ErrorCodeSchema,
    Links: LinksSchema,
    Meta: MetaSchema,
    OBError1: OBError1Schema,
    OBErrorResponse1: OBErrorResponse1Schema,
    OBExternalPermissions1Code: OBExternalPermissions1CodeSchema,
    OBExternalRequestStatus1Code: OBExternalRequestStatus1CodeSchema,
    OBReadConsent1: OBReadConsent1Schema,
    OBReadConsentResponse1: OBReadConsentResponse1Schema,
    OBReadData1: OBReadData1Schema,
    OBReadDataConsentResponse1: OBReadDataConsentResponse1Schema,
    OBRisk2: OBRisk2Schema,
  })
  .post('/account-access-consents', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AccountAccessConsentsModel.postAccountAccessConsentsHeaders,
    body: 'OBReadConsent1',
    response: {
      201: 'OBReadConsentResponse1',
      400: 'OBErrorResponse1',
      401: t.Void(),
      403: 'OBErrorResponse1',
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      415: t.Void(),
      500: 'OBErrorResponse1',
    },
    detail: {
      tags: ['AccountAccess'],
      summary: 'Create Account Access Consents',
      description: 'Create Account Access Consents',
      operationId: 'postAccountAccessConsents',
      security: [
        {
          'Client-Credentials-Token': ['sandbox-uk-account-info-api-v1', 'accounts'],
          'Client-Id': [],
        },
      ],
    },
  })
  .get('/account-access-consents/:consentId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AccountAccessConsentsModel.getAccountAccessConsentsByConsentIdParams,
    headers: AccountAccessConsentsModel.getAccountAccessConsentsByConsentIdHeaders,
    response: {
      200: 'OBReadConsentResponse1',
      400: 'OBErrorResponse1',
      401: t.Void(),
      403: 'OBErrorResponse1',
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: 'OBErrorResponse1',
    },
    detail: {
      tags: ['AccountAccess'],
      summary: 'Get Account Access Consents',
      description: 'Get Account Access Consents by Consent ID',
      operationId: 'getAccountAccessConsentsByConsentId',
      security: [
        {
          'Client-Credentials-Token': ['sandbox-uk-account-info-api-v1', 'accounts'],
          'Client-Id': [],
        },
      ],
    },
  })
  .delete('/account-access-consents/:consentId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AccountAccessConsentsModel.deleteAccountAccessConsentsByConsentIdParams,
    headers: AccountAccessConsentsModel.deleteAccountAccessConsentsByConsentIdHeaders,
    response: {
      204: t.Void(),
      400: 'OBErrorResponse1',
      401: t.Void(),
      403: 'OBErrorResponse1',
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: 'OBErrorResponse1',
    },
    detail: {
      tags: ['AccountAccess'],
      summary: 'Delete Account Access Consents',
      description: 'Delete Account Access Consents by Consent ID',
      operationId: 'deleteAccountAccessConsentsByConsentId',
      security: [
        {
          'Client-Credentials-Token': ['sandbox-uk-account-info-api-v1', 'accounts'],
          'Client-Id': [],
        },
      ],
    },
  })
