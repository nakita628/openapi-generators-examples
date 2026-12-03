import { Elysia, t } from 'elysia'
import {
  CreationDateTimeSchema,
  ISODateTimeSchema,
  LinksSchema,
  MetaSchema,
  OBError1Schema,
  OBErrorResponse1Schema,
  OBExternalStatusReason1CodeSchema,
  OBInternalConsentStatus1CodeSchema,
  OBReadConsent1Schema,
  OBReadConsentResponse1Schema,
  OBRisk2Schema,
  OBStatusReasonSchema,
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
    OBExternalStatusReason1Code: OBExternalStatusReason1CodeSchema,
    OBInternalConsentStatus1Code: OBInternalConsentStatus1CodeSchema,
    OBReadConsent1: OBReadConsent1Schema,
    OBReadConsentResponse1: OBReadConsentResponse1Schema,
    OBRisk2: OBRisk2Schema,
    OBStatusReason: OBStatusReasonSchema,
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
      tags: ['Account Access Consents'],
      summary: 'Create an Account Access Consent',
      description:
        'Enables an AISP to ask an ASPSP to create a new account-access-consent resource, by sending a copy of the consent to the ASPSP.',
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
      tags: ['Account Access Consents'],
      summary: 'Get an Account Access Consent',
      description: 'Enables an AISP to retrieve the status of an AIS consent.',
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
      tags: ['Account Access Consents'],
      summary: 'Delete an Account Access Consent',
      description: 'Enables an AISP to inform the ASPSP that the PSU has revoked their consent.',
      operationId: 'DeleteAccountAccessConsentsConsentId',
      security: [{ TPPOAuth2Security: ['accounts'] }],
    },
  })
